import { createContext, useContext, useState } from 'react'

// Status constants
export const STATUSES = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved'
}

// Priority constants
export const PRIORITIES = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent'
}

// Valid status transitions
const STATUS_TRANSITIONS = {
  [STATUSES.OPEN]: [STATUSES.IN_PROGRESS, STATUSES.RESOLVED],
  [STATUSES.IN_PROGRESS]: [STATUSES.OPEN, STATUSES.RESOLVED],
  [STATUSES.RESOLVED]: [STATUSES.OPEN, STATUSES.IN_PROGRESS]
}

// Mock data
const initialTickets = [
  {
    id: '1',
    title: 'Cannot login to account',
    description: 'User is unable to login despite entering correct credentials. Password reset also not working.',
    priority: PRIORITIES.HIGH,
    status: STATUSES.OPEN,
    createdAt: new Date('2024-01-15T10:30:00').toISOString()
  },
  {
    id: '2',
    title: 'Payment processing failed',
    description: 'Customer received an error during checkout. Transaction ID: TXN-12345. Amount was deducted but order not confirmed.',
    priority: PRIORITIES.URGENT,
    status: STATUSES.IN_PROGRESS,
    createdAt: new Date('2024-01-14T14:20:00').toISOString()
  },
  {
    id: '3',
    title: 'Feature request: Dark mode',
    description: 'Customer requesting dark mode option for the dashboard. Says current bright theme is hard on the eyes.',
    priority: PRIORITIES.LOW,
    status: STATUSES.OPEN,
    createdAt: new Date('2024-01-13T09:00:00').toISOString()
  },
  {
    id: '4',
    title: 'App crashes on mobile',
    description: 'The mobile app crashes when trying to view order history. Device: iPhone 14, iOS 17.2.',
    priority: PRIORITIES.HIGH,
    status: STATUSES.IN_PROGRESS,
    createdAt: new Date('2024-01-12T16:45:00').toISOString()
  },
  {
    id: '5',
    title: 'Update billing address',
    description: 'Customer needs to update their billing address for upcoming invoice.',
    priority: PRIORITIES.MEDIUM,
    status: STATUSES.RESOLVED,
    createdAt: new Date('2024-01-10T11:15:00').toISOString()
  },
  {
    id: '6',
    title: 'Slow page load times',
    description: 'Dashboard takes over 10 seconds to load. Customer on high-speed internet connection.',
    priority: PRIORITIES.MEDIUM,
    status: STATUSES.OPEN,
    createdAt: new Date('2024-01-16T08:00:00').toISOString()
  }
]

const TicketContext = createContext(null)

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets)

  // Get all tickets, optionally filtered by status
  const getTickets = (statusFilter = null) => {
    if (!statusFilter || statusFilter === 'All') {
      return tickets
    }
    return tickets.filter(ticket => ticket.status === statusFilter)
  }

  // Get a single ticket by ID
  const getTicketById = (id) => {
    return tickets.find(ticket => ticket.id === id)
  }

  // Create a new ticket
  const createTicket = (ticketData) => {
    const newTicket = {
      id: Date.now().toString(),
      ...ticketData,
      status: STATUSES.OPEN,
      createdAt: new Date().toISOString()
    }
    setTickets(prev => [newTicket, ...prev])
    return newTicket
  }

  // Update ticket status
  const updateTicketStatus = (id, newStatus) => {
    setTickets(prev => 
      prev.map(ticket => {
        if (ticket.id === id) {
          const validTransitions = STATUS_TRANSITIONS[ticket.status]
          if (validTransitions?.includes(newStatus)) {
            return { ...ticket, status: newStatus }
          }
          console.warn(`Invalid status transition from ${ticket.status} to ${newStatus}`)
          return ticket
        }
        return ticket
      })
    )
  }

  // Get valid next statuses for a ticket
  const getValidTransitions = (currentStatus) => {
    return STATUS_TRANSITIONS[currentStatus] || []
  }

  // Update ticket details
  const updateTicket = (id, updates) => {
    setTickets(prev =>
      prev.map(ticket =>
        ticket.id === id ? { ...ticket, ...updates } : ticket
      )
    )
  }

  // Delete a ticket
  const deleteTicket = (id) => {
    setTickets(prev => prev.filter(ticket => ticket.id !== id))
  }

  const value = {
    tickets,
    getTickets,
    getTicketById,
    createTicket,
    updateTicketStatus,
    updateTicket,
    deleteTicket,
    getValidTransitions,
    STATUSES,
    PRIORITIES
  }

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  )
}

export function useTickets() {
  const context = useContext(TicketContext)
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider')
  }
  return context
}
