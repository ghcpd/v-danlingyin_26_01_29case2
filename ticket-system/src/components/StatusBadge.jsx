import { STATUSES } from '../context/TicketContext'

function StatusBadge({ status }) {
  const getStatusClass = () => {
    switch (status) {
      case STATUSES.OPEN:
        return 'status-open'
      case STATUSES.IN_PROGRESS:
        return 'status-in-progress'
      case STATUSES.RESOLVED:
        return 'status-resolved'
      default:
        return ''
    }
  }

  return (
    <span className={`status-badge ${getStatusClass()}`}>
      {status}
    </span>
  )
}

export default StatusBadge
