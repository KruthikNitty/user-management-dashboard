import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch all users
export const getUsers = () => axios.get(BASE_URL);

// Add a new user (JSONPlaceholder simulates success, doesn't persist)
export const addUser = (user) => axios.post(BASE_URL, user);

// Update an existing user (JSONPlaceholder simulates success, doesn't persist)
export const updateUser = (id, user) => axios.put(`${BASE_URL}/${id}`, user);

// Delete a user (JSONPlaceholder simulates success, doesn't persist)
export const deleteUser = (id) => axios.delete(`${BASE_URL}/${id}`);
