import './FilterBar.css';
import { FilterState } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onApply: () => void;
}

function FilterBar({ filters, onFilterChange, onApply }: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Ticket filters">
      <div className="filter-bar__field">
        <label htmlFor="ticket-search" className="filter-bar__label">
          Search
        </label>
        <input
          id="ticket-search"
          type="text"
          name="search"
          className="filter-bar__input"
          placeholder="Search tickets"
          value={filters.search}
          onChange={onFilterChange}
        />
      </div>

      <div className="filter-bar__field">
        <label htmlFor="ticket-priority" className="filter-bar__label">
          Priority
        </label>
        <select
          id="ticket-priority"
          name="priority"
          className="filter-bar__select"
          value={filters.priority}
          onChange={onFilterChange}
        >
          <option value="">All priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="filter-bar__field">
        <label htmlFor="ticket-status" className="filter-bar__label">
          Status
        </label>
        <select
          id="ticket-status"
          name="status"
          className="filter-bar__select"
          value={filters.status}
          onChange={onFilterChange}
        >
          <option value="">All statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Blocked">Blocked</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="filter-bar__actions">
        <button type="button" className="filter-bar__button" onClick={onApply}>
          Apply Filter
        </button>
      </div>
    </section>
  );
}

export default FilterBar;
