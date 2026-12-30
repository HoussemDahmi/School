// pending teacher signups with Approve/Reject.

function Approvals({ users, server, onUpdate }) {
  return (
    <div className="admin-card">
      <h5 className="admin-card-title">{users.length} waiting for approval</h5>

      {users.length === 0 ? (
        <p className="admin-empty">All caught up, nothing to review.</p>
      ) : (
        <div className="table-responsive">
          <table className="table admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Details</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td><span className={`admin-badge role-${u.role}`}>{u.role}</span></td>
                  <td>
                    {u.role === "teacher" && (
                      <>
                        {u.field}{" "}
                        {u.cv && <a href={`${server}/${u.cv}`} target="_blank" rel="noreferrer">(CV)</a>}
                      </>
                    )}
                    {u.role === "parent" && <>Child: {u.childPhone}</>}
                    {u.role === "student" && <>{u.phone}</>}
                  </td>
                  <td className="text-right text-nowrap">
                    <button className="admin-btn admin-btn-approve mr-10" onClick={() => onUpdate(u._id, "active")}>
                      Approve
                    </button>
                    <button className="admin-btn admin-btn-reject" onClick={() => onUpdate(u._id, "rejected")}>
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Approvals;