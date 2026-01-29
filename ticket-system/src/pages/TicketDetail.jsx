import { useParams, useNavigate, Link } from 'react-router-dom'
import { useTickets } from '../context/TicketContext'
import PriorityBadge from '../components/PriorityBadge'
import StatusTransition from '../components/StatusTransition'

function TicketDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getTicketById, deleteTicket } = useTickets()
  
  const ticket = getTicketById(id)

  if (!ticket) {
    return (
      <div className="not-found">
        <h2>Ticket Not Found</h2>
        <p>The ticket you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Tickets</Link>
      </div>
    )
  }

  const formattedDate = new Date(ticket.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      deleteTicket(ticket.id)
      navigate('/')
    }
  }

  return (
    <div className="ticket-detail-page">
      <div className="detail-header">
        <Link to="/" className="back-link">← Back to Tickets</Link>
        <button className="btn-danger" onClick={handleDelete}>
          Delete Ticket
        </button>
      </div>

      <div className="ticket-detail-card">
        <div className="detail-title-section">
          <h2>{ticket.title}</h2>
          <PriorityBadge priority={ticket.priority} />
        </div>

        <div className="detail-meta">
          <span className="meta-item">
            <span className="meta-label">Ticket ID:</span>
            <span className="meta-value">#{ticket.id}</span>
          </span>
          <span className="meta-item">
            <span className="meta-label">Created:</span>
            <span className="meta-value">{formattedDate}</span>
          </span>
        </div>

        <StatusTransition ticket={ticket} />

        <div className="detail-section">
          <h3>Description</h3>
          <p className="ticket-full-description">{ticket.description}</p>
        </div>
      </div>
    </div>
  )
}

export default TicketDetail
