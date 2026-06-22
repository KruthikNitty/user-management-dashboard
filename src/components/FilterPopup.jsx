import { useState } from "react";

const EMPTY_FILTERS = { firstName: "", lastName: "", email: "", department: "" };

export default function FilterPopup({ filters, onApply, onClose }) {
  const [local, setLocal] = useState(filters);

  function handleClear() {
    setLocal(EMPTY_FILTERS);
    onApply(EMPTY_FILTERS);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Filter Users</h2>
        {Object.keys(EMPTY_FILTERS).map((field) => (
          <div className="form-group" key={field}>
            <label htmlFor={`filter-${field}`}>{field}</label>
            <input
              id={`filter-${field}`}
              value={local[field]}
              onChange={(e) => setLocal({ ...local, [field]: e.target.value })}
            />
          </div>
        ))}
        <div className="modal-actions">
          <button onClick={handleClear}>Clear</button>
          <button className="btn-primary" onClick={() => onApply(local)}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
