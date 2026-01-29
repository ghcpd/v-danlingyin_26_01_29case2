import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import PriorityBadge from './PriorityBadge'

function TicketCard({ ticket }) {
  const formattedDate = new Date(ticket.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <Link to={`/ticket/${ticket.id}`} className="ticket-card">
      <div className="ticket-card-header">
        <h3 className="ticket-title">{ticket.title}</h3>
        <PriorityBadge priority={ticket.priority} />
      </div>
      <p className="ticket-description">{ticket.description}</p>
      <div className="ticket-card-footer">
        <StatusBadge status={ticket.status} />
        <span className="ticket-date">Created: {formattedDate}</span>
      </div>
    </Link>
  )
}

export default TicketCard
