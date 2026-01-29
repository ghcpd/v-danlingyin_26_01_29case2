import { PRIORITIES } from '../context/TicketContext'

function PriorityBadge({ priority }) {
  const getPriorityClass = () => {
    switch (priority) {
      case PRIORITIES.LOW:
        return 'priority-low'
      case PRIORITIES.MEDIUM:
        return 'priority-medium'
      case PRIORITIES.HIGH:
        return 'priority-high'
      case PRIORITIES.URGENT:
        return 'priority-urgent'
      default:
        return ''
    }
  }

  const getPriorityIcon = () => {
    switch (priority) {
      case PRIORITIES.LOW:
        return '↓'
      case PRIORITIES.MEDIUM:
        return '→'
      case PRIORITIES.HIGH:
        return '↑'
      case PRIORITIES.URGENT:
        return '⚠️'
      default:
        return ''
    }
  }

  return (
    <span className={`priority-badge ${getPriorityClass()}`}>
      <span className="priority-icon">{getPriorityIcon()}</span>
      {priority}
    </span>
  )
}

export default PriorityBadge
