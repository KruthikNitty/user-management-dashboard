import { useState, useEffect, useMemo } from "react";
import { getUsers } from "../api/userApi";

// JSONPlaceholder returns a single "name" field and no "department".
// Assumption: split "name" into firstName/lastName, and map company.name -> department.
function transformUser(apiUser) {
  const [firstName, ...rest] = apiUser.name.split(" ");
  return {
    id: apiUser.id,
    firstName,
    lastName: rest.join(" ") || "",
    email: apiUser.email,
    department: apiUser.company?.name || "N/A",
  };
}

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });
  const [sortConfig, setSortConfig] = useState({ key: "id", direction: "asc" });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await getUsers();
      setUsers(res.data.map(transformUser));
    } catch (err) {
      setError("Failed to load users. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  // Add/Update/Delete mutate local state directly since JSONPlaceholder
  // doesn't actually persist changes server-side.
  function addUserLocal(user) {
    setUsers((prev) => [{ ...user, id: Date.now() }, ...prev]);
  }

  function updateUserLocal(id, updatedUser) {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updatedUser } : u)));
  }

  function deleteUserLocal(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...users];

    // Global search across all visible fields
    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(s) ||
          u.lastName.toLowerCase().includes(s) ||
          u.email.toLowerCase().includes(s) ||
          u.department.toLowerCase().includes(s)
      );
    }

    // Filter popup (per-field)
    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim()) {
        result = result.filter((u) =>
          u[key]?.toLowerCase().includes(value.toLowerCase())
        );
      }
    });

    // Sort
    result.sort((a, b) => {
      const aVal = a[sortConfig.key]?.toString().toLowerCase() ?? "";
      const bVal = b[sortConfig.key]?.toString().toLowerCase() ?? "";
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, search, filters, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / limit));
  const safePage = Math.min(page, totalPages);
  const paginatedUsers = filteredAndSorted.slice(
    (safePage - 1) * limit,
    safePage * limit
  );

  return {
    users: paginatedUsers,
    totalUsers: filteredAndSorted.length,
    totalPages,
    loading,
    error,
    search,
    setSearch,
    filters,
    setFilters,
    sortConfig,
    setSortConfig,
    page: safePage,
    setPage,
    limit,
    setLimit,
    fetchUsers,
    addUserLocal,
    updateUserLocal,
    deleteUserLocal,
  };
}
