import { STATUSES } from '../context/TicketContext'

function StatusFilter({ currentFilter, onFilterChange }) {
  const filterOptions = ['All', STATUSES.OPEN, STATUSES.IN_PROGRESS, STATUSES.RESOLVED]

  return (
    <div className="status-filter">
      <label className="filter-label">Filter by Status:</label>
      <div className="filter-buttons">
        {filterOptions.map(status => (
          <button
            key={status}
            className={`filter-btn ${currentFilter === status ? 'active' : ''}`}
            onClick={() => onFilterChange(status)}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  )
}

export default StatusFilter
