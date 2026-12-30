import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import UsersTable from "./UsersTable";
import Approvals from "./Approvals";

const SERVER = "http://localhost:3000";

// left sidebar items
const menu = [
  { view: "overview", label: "Overview", icon: "fal fa-tachometer-alt" },
  { view: "approvals", label: "Approvals", icon: "fal fa-user-clock" },
  { view: "student", label: "Students", icon: "fal fa-user-graduate" },
  { view: "parent", label: "Parents", icon: "fal fa-users" },
  { view: "teacher", label: "Teachers", icon: "fal fa-chalkboard-teacher" },
];

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState("overview");          // which page is shown
  const [sidebarOpen, setSidebarOpen] = useState(false); // phones only

  // load all users once, every view filters from this list
  useEffect(() => {
    axios.get(`${SERVER}/users`)
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("failed to load users.");
        setLoading(false);
      });
  }, []);

  // approve ("active") or reject ("rejected") a teacher
  function updateStatus(id, status) {
    axios.patch(`${SERVER}/users/${id}/status`, { status })
      .then(() => {
        // update that one user in our list, so every view refreshes
        setUsers(users.map((u) => (u._id === id ? { ...u, status: status } : u)));
      })
      .catch(() => setError("Could not update this user. Try again."));
  }

  function openView(newView) {
    setView(newView);
    setSidebarOpen(false);
  }

  const count = (role) => users.filter((u) => u.role === role).length;
  const pending = users.filter((u) => u.status === "pending");
  const recent = [...users].reverse().slice(0, 5); // newest 5

  const stats = [
    { label: "Students", value: count("student"), icon: "fal fa-user-graduate", color: "blue" },
    { label: "Parents", value: count("parent"), icon: "fal fa-users", color: "purple" },
    { label: "Teachers", value: count("teacher"), icon: "fal fa-chalkboard-teacher", color: "orange" },
    { label: "Pending approvals", value: pending.length, icon: "fal fa-user-clock", color: "yellow" },
  ];

  const currentLabel = menu.find((m) => m.view === view).label;

  return (
    <div className="admin-wrapper">

      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-logo">
          <img src="/img/logo/f_logo.png" alt="logo" />
        </div>

        <ul className="admin-menu">
          {menu.map((item) => (
            <li key={item.view}>
              <button
                className={view === item.view ? "active" : ""}
                onClick={() => openView(item.view)}
              >
                <i className={item.icon} /> {item.label}
                {item.view === "approvals" && pending.length > 0 && (
                  <span className="admin-menu-count">{pending.length}</span>
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="admin-sidebar-footer">
          <NavLink to="/"><i className="fal fa-arrow-left" /> Back to site</NavLink>
        </div>
      </aside>

      {sidebarOpen && <div className="admin-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="d-flex align-items-center">
            <button className="admin-toggle d-lg-none" onClick={() => setSidebarOpen(true)}>
              <i className="fal fa-bars" />
            </button>
            <h4 className="mb-0">{currentLabel}</h4>
          </div>
          <div className="admin-user">
            <span>Admin</span>
            <div className="admin-avatar">A</div>
          </div>
        </header>

        <main className="admin-content">
          {loading && <p>Loading...</p>}
          {error && <div className="alert alert-danger">{error}</div>}

          {!loading && view === "overview" && (
            <>
              <div className="row">
                {stats.map((s) => (
                  <div className="col-xl-3 col-md-6" key={s.label}>
                    <div className="admin-card stat-card">
                      <div className={`stat-icon ${s.color}`}><i className={s.icon} /></div>
                      <div>
                        <h3>{s.value}</h3>
                        <span>{s.label}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="admin-card">
                <h5 className="admin-card-title">Recent signups</h5>
                {recent.length === 0 ? (
                  <p className="admin-empty">No users yet.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table admin-table">
                      <thead>
                        <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr>
                      </thead>
                      <tbody>
                        {recent.map((u) => (
                          <tr key={u._id}>
                            <td>{u.firstName} {u.lastName}</td>
                            <td>{u.email}</td>
                            <td><span className={`admin-badge role-${u.role}`}>{u.role}</span></td>
                            <td><span className={`admin-badge status-${u.status}`}>{u.status || "-"}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}


          {!loading && view === "approvals" && (
            <Approvals users={pending} server={SERVER} onUpdate={updateStatus} />
          )}


          {!loading && (view === "student" || view === "parent" || view === "teacher") && (
            <UsersTable
              role={view}
              users={users.filter((u) => u.role === view)}
              server={SERVER}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;