import { useState, useEffect, useMemo } from "react";
import Header from "../components/Header.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import ExpenseFilter from "../components/ExpenseFilter.jsx";
import SearchBar from "../components/SearchBar.jsx";
import expenseService from "../services/expenseService.js";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const [editingExpense, setEditingExpense] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  // Load expenses when the dashboard first mounts
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setLoadError("");
      const data = await expenseService.getExpenses();
      setExpenses(data);
    } catch (error) {
      setLoadError("Unable to load expenses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Shows a temporary success/error message
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const handleAddOrUpdate = async (expenseData) => {
    try {
      if (editingExpense) {
        await expenseService.updateExpense(editingExpense._id, expenseData);
        showMessage("success", "Expense updated successfully");
        setEditingExpense(null);
      } else {
        await expenseService.createExpense(expenseData);
        showMessage("success", "Expense added successfully");
      }
      fetchExpenses();
    } catch (error) {
      const backendMessage = error.response?.data?.message;
      showMessage("error", backendMessage || "Unable to save expense");
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );
    if (!confirmed) return;

    try {
      await expenseService.deleteExpense(id);
      showMessage("success", "Expense deleted successfully");
      fetchExpenses();
    } catch (error) {
      showMessage("error", "Unable to delete expense");
    }
  };

  // Applies search, category filter, and date filter to the expense list
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Search by title
    if (searchTerm.trim()) {
      result = result.filter((exp) =>
        exp.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "All") {
      result = result.filter((exp) => exp.category === categoryFilter);
    }

    // Date filter
    const now = new Date();
    if (dateFilter === "ThisMonth") {
      result = result.filter((exp) => {
        const d = new Date(exp.date);
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear()
        );
      });
    } else if (dateFilter === "LastMonth") {
      const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      result = result.filter((exp) => {
        const d = new Date(exp.date);
        return (
          d.getMonth() === lastMonthDate.getMonth() &&
          d.getFullYear() === lastMonthDate.getFullYear()
        );
      });
    } else if (dateFilter === "Custom" && customStartDate && customEndDate) {
      const start = new Date(customStartDate);
      const end = new Date(customEndDate);
      end.setHours(23, 59, 59, 999);
      result = result.filter((exp) => {
        const d = new Date(exp.date);
        return d >= start && d <= end;
      });
    }

    // Newest first
    result.sort((a, b) => new Date(b.date) - new Date(a.date));

    return result;
  }, [expenses, searchTerm, categoryFilter, dateFilter, customStartDate, customEndDate]);

  return (
    <div className="dashboard">
      <Header />

      {message.text && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      <SummaryCards expenses={expenses} />

      <div className="dashboard-content">
        <div className="form-section">
          <ExpenseForm
            onSubmit={handleAddOrUpdate}
            editingExpense={editingExpense}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        <div className="list-section">
          <div className="controls-row">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ExpenseFilter
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              dateFilter={dateFilter}
              setDateFilter={setDateFilter}
              customStartDate={customStartDate}
              setCustomStartDate={setCustomStartDate}
              customEndDate={customEndDate}
              setCustomEndDate={setCustomEndDate}
            />
          </div>

          {loading && <p className="loading-text">Loading expenses...</p>}
          {loadError && <p className="error-text">{loadError}</p>}

          {!loading && !loadError && (
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
