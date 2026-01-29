import { useTickets } from '../context/TicketContext'
import StatusBadge from './StatusBadge'

function StatusTransition({ ticket }) {
  const { updateTicketStatus, getValidTransitions } = useTickets()
  const validTransitions = getValidTransitions(ticket.status)

  const handleStatusChange = (newStatus) => {
    updateTicketStatus(ticket.id, newStatus)
  }

  return (
    <div className="status-transition">
      <div className="current-status">
        <span className="label">Current Status:</span>
        <StatusBadge status={ticket.status} />
      </div>
      
      {validTransitions.length > 0 && (
        <div className="transition-actions">
          <span className="label">Change to:</span>
          <div className="transition-buttons">
            {validTransitions.map(status => (
              <button
                key={status}
                className={`transition-btn transition-${status.toLowerCase().replace(' ', '-')}`}
                onClick={() => handleStatusChange(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default StatusTransition
