const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

function ExpenseFilter({
  categoryFilter,
  setCategoryFilter,
  dateFilter,
  setDateFilter,
  customStartDate,
  setCustomStartDate,
  customEndDate,
  setCustomEndDate,
}) {
  return (
    <div className="expense-filter">
      <div className="filter-group">
        <label htmlFor="categoryFilter">Category</label>
        <select
          id="categoryFilter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="dateFilter">Date</label>
        <select
          id="dateFilter"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="ThisMonth">This Month</option>
          <option value="LastMonth">Last Month</option>
          <option value="Custom">Custom Date Range</option>
        </select>
      </div>

      {dateFilter === "Custom" && (
        <div className="filter-group custom-date-range">
          <label htmlFor="startDate">From</label>
          <input
            id="startDate"
            type="date"
            value={customStartDate}
            onChange={(e) => setCustomStartDate(e.target.value)}
          />
          <label htmlFor="endDate">To</label>
          <input
            id="endDate"
            type="date"
            value={customEndDate}
            onChange={(e) => setCustomEndDate(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default ExpenseFilter;
