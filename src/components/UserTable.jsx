export default function UserTable({ users, sortConfig, onSort, onEdit, onDelete }) {
  const columns = [
    { key: "id", label: "ID" },
    { key: "firstName", label: "First Name" },
    { key: "lastName", label: "Last Name" },
    { key: "email", label: "Email" },
    { key: "department", label: "Department" },
  ];

  function handleSort(key) {
    const direction =
      sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc";
    onSort({ key, direction });
  }

  if (users.length === 0) {
    return <p className="empty-state">No users match your search/filters.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} onClick={() => handleSort(col.key)}>
                {col.label}
                {sortConfig.key === col.key &&
                  (sortConfig.direction === "asc" ? " \u25B2" : " \u25BC")}
              </th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.firstName}</td>
              <td>{u.lastName}</td>
              <td>{u.email}</td>
              <td>{u.department}</td>
              <td className="actions-cell">
                <button onClick={() => onEdit(u)}>Edit</button>
                <button className="btn-danger" onClick={() => onDelete(u)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
