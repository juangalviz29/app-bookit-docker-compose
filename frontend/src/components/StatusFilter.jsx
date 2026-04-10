const options = ["ALL", "PENDING", "DONE", "CANCELLED"];

function StatusFilter({ selectedStatus, onChange }) {
  return (
    <label className="filter-control">
      Estado
      <select value={selectedStatus} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option === "ALL" ? "Todos" : option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default StatusFilter;
