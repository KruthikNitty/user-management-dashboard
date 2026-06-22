import { useState } from "react";
import useUsers from "../hooks/useUsers";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import FilterPopup from "../components/FilterPopup";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import ErrorBanner from "../components/ErrorBanner";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { addUser, updateUser, deleteUser } from "../api/userApi";

export default function Dashboard() {
  const {
    users,
    totalUsers,
    totalPages,
    loading,
    error,
    search,
    setSearch,
    filters,
    setFilters,
    sortConfig,
    setSortConfig,
    page,
    setPage,
    limit,
    setLimit,
    addUserLocal,
    updateUserLocal,
    deleteUserLocal,
  } = useUsers();

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionError, setActionError] = useState(null);

  async function handleSave(formData) {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, formData);
        updateUserLocal(editingUser.id, formData);
      } else {
        const res = await addUser(formData);
        addUserLocal({ ...formData, id: res.data.id || Date.now() });
      }
      setShowForm(false);
      setEditingUser(null);
    } catch {
      setActionError("Could not save user. Please try again.");
    }
  }

  async function handleDelete(user) {
    try {
      await deleteUser(user.id);
      deleteUserLocal(user.id);
      setDeleteTarget(null);
    } catch {
      setActionError("Could not delete user. Please try again.");
    }
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>User Management Dashboard</h1>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        >
          + Add User
        </button>
      </header>

      {(error || actionError) && (
        <ErrorBanner
          message={error || actionError}
          onClose={() => setActionError(null)}
        />
      )}

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <button className="btn-secondary" onClick={() => setShowFilter(true)}>
          Filter
        </button>
        <span className="result-count">{totalUsers} users found</span>
      </div>

      {loading ? (
        <p className="loading-text">Loading users...</p>
      ) : (
        <UserTable
          users={users}
          sortConfig={sortConfig}
          onSort={setSortConfig}
          onEdit={(u) => {
            setEditingUser(u);
            setShowForm(true);
          }}
          onDelete={(u) => setDeleteTarget(u)}
        />
      )}

      {!loading && (
        <Pagination
          page={page}
          totalPages={totalPages}
          limit={limit}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      )}

      {showForm && (
        <UserForm
          initialData={editingUser}
          onSubmit={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
        />
      )}

      {showFilter && (
        <FilterPopup
          filters={filters}
          onApply={(f) => {
            setFilters(f);
            setShowFilter(false);
          }}
          onClose={() => setShowFilter(false)}
        />
      )}

      {deleteTarget && (
        <ConfirmDeleteModal
          user={deleteTarget}
          onConfirm={() => handleDelete(deleteTarget)}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
