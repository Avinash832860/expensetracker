// Formats a number as Indian Rupees, e.g. 12450 -> ₹12,450
const formatCurrency = (amount) => {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
};

function SummaryCards({ expenses }) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const numberOfExpenses = expenses.length;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const thisMonthTotal = expenses
    .filter((exp) => {
      const expDate = new Date(exp.date);
      return (
        expDate.getMonth() === currentMonth &&
        expDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="summary-cards">
      <div className="card">
        <p className="card-label">Total Expenses</p>
        <p className="card-value">{formatCurrency(totalExpenses)}</p>
      </div>
      <div className="card">
        <p className="card-label">Number of Expenses</p>
        <p className="card-value">{numberOfExpenses}</p>
      </div>
      <div className="card">
        <p className="card-label">This Month</p>
        <p className="card-value">{formatCurrency(thisMonthTotal)}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
