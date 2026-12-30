import { useState } from "react";

// shows all users.


function UsersTable({ role, users, server }) {
  const [search, setSearch] = useState("");

  const text = search.toLowerCase();
  const shown = users.filter((u) =>
    `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(text)
  );

  return (
    <div className="admin-card">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-20">
        <h5 className="admin-card-title mb-0">{users.length} {role}s</h5>
        <input
          className="admin-search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {shown.length === 0 ? (
        <p className="admin-empty">No {role}s found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                {role === "teacher" && <th>Field</th>}
                {role === "teacher" && <th>CV</th>}
                {role === "parent" && <th>Child's phone</th>}
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u._id}>
                  <td>
                    {role === "student" && u.profilePicture && (
                      <img className="avatar mr-10" src={`${server}/${u.profilePicture}`} alt="" />
                    )}
                    {u.firstName} {u.lastName}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  {role === "teacher" && <td>{u.field}</td>}
                  {role === "teacher" && (
                    <td>
                      {u.cv ? <a href={`${server}/${u.cv}`} target="_blank" rel="noreferrer">View</a> : "-"}
                    </td>
                  )}
                  {role === "parent" && <td>{u.childPhone}</td>}
                  <td><span className={`admin-badge status-${u.status}`}>{u.status || "-"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UsersTable;