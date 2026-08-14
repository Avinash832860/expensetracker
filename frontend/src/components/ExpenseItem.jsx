const formatCurrency = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <tr className="expense-row">
      <td data-label="Title">{expense.title}</td>
      <td data-label="Amount">{formatCurrency(expense.amount)}</td>
      <td data-label="Category">
        <span className={`category-badge category-${expense.category.toLowerCase()}`}>
          {expense.category}
        </span>
      </td>
      <td data-label="Date">{formatDate(expense.date)}</td>
      <td data-label="Description">{expense.description || "-"}</td>
      <td data-label="Actions" className="actions-cell">
        <button className="btn btn-small btn-edit" onClick={() => onEdit(expense)}>
          Edit
        </button>
        <button
          className="btn btn-small btn-delete"
          onClick={() => onDelete(expense._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseItem;
