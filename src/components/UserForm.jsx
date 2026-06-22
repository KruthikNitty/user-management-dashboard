import { useState } from "react";

export default function UserForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    firstName: initialData?.firstName || "",
    lastName: initialData?.lastName || "",
    email: initialData?.email || "",
    department: initialData?.department || "",
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.lastName.trim()) errs.lastName = "Last name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Enter a valid email address";
    }
    if (!form.department.trim()) errs.department = "Department is required";
    return errs;
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  }

  const fieldLabels = {
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email",
    department: "Department",
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{initialData ? "Edit User" : "Add User"}</h2>
        <form onSubmit={handleSubmit} noValidate>
          {Object.keys(fieldLabels).map((field) => (
            <div className="form-group" key={field}>
              <label htmlFor={field}>{fieldLabels[field]}</label>
              <input
                id={field}
                type={field === "email" ? "email" : "text"}
                value={form[field]}
                onChange={(e) => handleChange(field, e.target.value)}
              />
              {errors[field] && <span className="field-error">{errors[field]}</span>}
            </div>
          ))}
          <div className="modal-actions">
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
