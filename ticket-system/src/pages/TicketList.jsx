import { useState } from 'react'
import { useTickets } from '../context/TicketContext'
import TicketCard from '../components/TicketCard'
import StatusFilter from '../components/StatusFilter'

function TicketList() {
  const { getTickets, STATUSES } = useTickets()
  const [statusFilter, setStatusFilter] = useState('All')
  
  const tickets = getTickets(statusFilter)
  
  // Get counts for each status
  const allTickets = getTickets()
  const statusCounts = {
    all: allTickets.length,
    open: allTickets.filter(t => t.status === STATUSES.OPEN).length,
    inProgress: allTickets.filter(t => t.status === STATUSES.IN_PROGRESS).length,
    resolved: allTickets.filter(t => t.status === STATUSES.RESOLVED).length
  }

  return (
    <div className="ticket-list-page">
      <div className="page-header">
        <h2>Support Tickets</h2>
        <div className="status-summary">
          <span className="summary-item">
            <span className="summary-count">{statusCounts.all}</span> Total
          </span>
          <span className="summary-item open">
            <span className="summary-count">{statusCounts.open}</span> Open
          </span>
          <span className="summary-item in-progress">
            <span className="summary-count">{statusCounts.inProgress}</span> In Progress
          </span>
          <span className="summary-item resolved">
            <span className="summary-count">{statusCounts.resolved}</span> Resolved
          </span>
        </div>
      </div>

      <StatusFilter 
        currentFilter={statusFilter} 
        onFilterChange={setStatusFilter} 
      />

      <div className="tickets-grid">
        {tickets.length > 0 ? (
          tickets.map(ticket => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p>No tickets found with status "{statusFilter}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TicketList
