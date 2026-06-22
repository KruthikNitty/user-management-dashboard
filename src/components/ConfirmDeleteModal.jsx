export default function ConfirmDeleteModal({ user, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal modal-small" onClick={(e) => e.stopPropagation()}>
        <p>
          Delete <strong>{user.firstName} {user.lastName}</strong>? This cannot be undone.
        </p>
        <div className="modal-actions">
          <button onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
