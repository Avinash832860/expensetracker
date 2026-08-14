import axios from "axios";

// All expense-related API calls live here, kept separate from UI components.
// Vite's dev server proxies "/api" to the backend (see vite.config.js).
const API_BASE_URL = "/api/expenses";

// Get all expenses
const getExpenses = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// Get a single expense by id
const getExpenseById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

// Create a new expense
const createExpense = async (expenseData) => {
  const response = await axios.post(API_BASE_URL, expenseData);
  return response.data;
};

// Update an existing expense
const updateExpense = async (id, expenseData) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, expenseData);
  return response.data;
};

// Delete an expense
const deleteExpense = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};

export default {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
