const Expense = require("../models/Expense");

// GET /api/expenses
// Returns all expenses, newest first
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching expenses" });
  }
};

// GET /api/expenses/:id
// Returns a single expense by id
const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching expense" });
  }
};

// POST /api/expenses
// Creates a new expense
const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    // Basic backend validation (frontend also validates, but we never trust the client)
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (amount === undefined || amount === null || Number(amount) <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }
    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }
    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const expense = await Expense.create({
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      description: description ? description.trim() : "",
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message || "Unable to create expense" });
  }
};

// PUT /api/expenses/:id
// Updates an existing expense
const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ message: "Title cannot be empty" });
    }
    if (amount !== undefined && Number(amount) <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (title !== undefined) expense.title = title.trim();
    if (amount !== undefined) expense.amount = Number(amount);
    if (category !== undefined) expense.category = category;
    if (date !== undefined) expense.date = date;
    if (description !== undefined) expense.description = description.trim();

    const updatedExpense = await expense.save();
    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(400).json({ message: error.message || "Unable to update expense" });
  }
};

// DELETE /api/expenses/:id
// Deletes an expense
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    await expense.deleteOne();
    res.status(200).json({ message: "Expense deleted successfully", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting expense" });
  }
};

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
