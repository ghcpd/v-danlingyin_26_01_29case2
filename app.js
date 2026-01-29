const { useState, useEffect } = React;

// Mock data for initial tickets
const initialTickets = [
  {
    id: 1,
    title: "Login page not responding",
    description: "Users are unable to access the login page. The page loads but the submit button doesn't work.",
    priority: "High",
    status: "Open",
    createdAt: new Date("2026-01-28T10:30:00").toISOString()
  },
  {
    id: 2,
    title: "Payment gateway timeout",
    description: "Payment processing is timing out after 30 seconds. Users are getting error messages.",
    priority: "Critical",
    status: "In Progress",
    createdAt: new Date("2026-01-28T09:15:00").toISOString()
  },
  {
    id: 3,
    title: "Email notifications not sending",
    description: "Automated email notifications are not being sent to customers after order placement.",
    priority: "Medium",
    status: "Open",
    createdAt: new Date("2026-01-27T14:20:00").toISOString()
  },
  {
    id: 4,
    title: "Dashboard loading slowly",
    description: "The main dashboard is taking more than 5 seconds to load all widgets.",
    priority: "Low",
    status: "Resolved",
    createdAt: new Date("2026-01-26T11:00:00").toISOString()
  },
  {
    id: 5,
    title: "Mobile app crash on Android",
    description: "The mobile application crashes on Android 12 devices when accessing the profile section.",
    priority: "High",
    status: "In Progress",
    createdAt: new Date("2026-01-29T08:45:00").toISOString()
  }
];

// Ticket List Component
function TicketList({ tickets, onSelectTicket, selectedStatus, onStatusChange }) {
  const statuses = ["All", "Open", "In Progress", "Resolved"];
  
  const filteredTickets = selectedStatus === "All" 
    ? tickets 
    : tickets.filter(ticket => ticket.status === selectedStatus);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case "Critical": return "#d32f2f";
      case "High": return "#f57c00";
      case "Medium": return "#fbc02d";
      case "Low": return "#388e3c";
      default: return "#757575";
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Open": return "#1976d2";
      case "In Progress": return "#f57c00";
      case "Resolved": return "#388e3c";
      default: return "#757575";
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="ticket-list">
      <div className="status-filter">
        <h3>Filter by Status</h3>
        <div className="status-buttons">
          {statuses.map(status => (
            <button
              key={status}
              className={`filter-btn ${selectedStatus === status ? 'active' : ''}`}
              onClick={() => onStatusChange(status)}
            >
              {status}
              {status !== "All" && (
                <span className="badge">
                  {tickets.filter(t => t.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="tickets-container">
        <h3>Tickets ({filteredTickets.length})</h3>
        {filteredTickets.length === 0 ? (
          <div className="empty-state">No tickets found</div>
        ) : (
          filteredTickets.map(ticket => (
            <div 
              key={ticket.id} 
              className="ticket-card"
              onClick={() => onSelectTicket(ticket)}
            >
              <div className="ticket-header">
                <h4>{ticket.title}</h4>
                <span 
                  className="priority-badge"
                  style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                >
                  {ticket.priority}
                </span>
              </div>
              <p className="ticket-description">{ticket.description}</p>
              <div className="ticket-footer">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(ticket.status) }}
                >
                  {ticket.status}
                </span>
                <span className="ticket-date">{formatDate(ticket.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Ticket Detail Component
function TicketDetail({ ticket, onClose, onStatusUpdate, onDelete }) {
  const [selectedStatus, setSelectedStatus] = useState(ticket.status);
  const statuses = ["Open", "In Progress", "Resolved"];

  const handleStatusUpdate = () => {
    onStatusUpdate(ticket.id, selectedStatus);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case "Critical": return "#d32f2f";
      case "High": return "#f57c00";
      case "Medium": return "#fbc02d";
      case "Low": return "#388e3c";
      default: return "#757575";
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="ticket-detail">
      <div className="detail-header">
        <h2>Ticket Details</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <label>Ticket ID</label>
          <p>#{ticket.id}</p>
        </div>

        <div className="detail-section">
          <label>Title</label>
          <h3>{ticket.title}</h3>
        </div>

        <div className="detail-section">
          <label>Description</label>
          <p>{ticket.description}</p>
        </div>

        <div className="detail-row">
          <div className="detail-section">
            <label>Priority</label>
            <span 
              className="priority-badge large"
              style={{ backgroundColor: getPriorityColor(ticket.priority) }}
            >
              {ticket.priority}
            </span>
          </div>

          <div className="detail-section">
            <label>Current Status</label>
            <p className="current-status">{ticket.status}</p>
          </div>
        </div>

        <div className="detail-section">
          <label>Created At</label>
          <p>{formatDate(ticket.createdAt)}</p>
        </div>

        <div className="detail-section status-update">
          <label>Update Status</label>
          <div className="status-update-controls">
            <select 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="status-select"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <button 
              className="btn-primary"
              onClick={handleStatusUpdate}
              disabled={selectedStatus === ticket.status}
            >
              Update Status
            </button>
          </div>
        </div>

        <div className="detail-actions">
          <button className="btn-danger" onClick={() => onDelete(ticket.id)}>
            Delete Ticket
          </button>
        </div>
      </div>
    </div>
  );
}

// Create Ticket Form Component
function CreateTicketForm({ onClose, onCreateTicket }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium"
  });

  const priorities = ["Low", "Medium", "High", "Critical"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim() && formData.description.trim()) {
      onCreateTicket(formData);
      setFormData({ title: "", description: "", priority: "Medium" });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Create New Ticket</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="ticket-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Brief description of the issue"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed description of the issue"
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority *</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [view, setView] = useState("list"); // "list" or "detail"

  useEffect(() => {
    // Load tickets from localStorage or use initial data
    const savedTickets = localStorage.getItem("tickets");
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    } else {
      setTickets(initialTickets);
      localStorage.setItem("tickets", JSON.stringify(initialTickets));
    }
  }, []);

  useEffect(() => {
    // Save tickets to localStorage whenever they change
    if (tickets.length > 0) {
      localStorage.setItem("tickets", JSON.stringify(tickets));
    }
  }, [tickets]);

  const handleCreateTicket = (formData) => {
    const newTicket = {
      id: tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1,
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      status: "Open",
      createdAt: new Date().toISOString()
    };
    
    setTickets([newTicket, ...tickets]);
    setShowCreateForm(false);
  };

  const handleStatusUpdate = (ticketId, newStatus) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: newStatus }
        : ticket
    ));
    
    // Update selected ticket if it's currently displayed
    if (selectedTicket && selectedTicket.id === ticketId) {
      setSelectedTicket({ ...selectedTicket, status: newStatus });
    }
  };

  const handleDeleteTicket = (ticketId) => {
    if (confirm("Are you sure you want to delete this ticket?")) {
      setTickets(tickets.filter(ticket => ticket.id !== ticketId));
      setSelectedTicket(null);
      setView("list");
    }
  };

  const handleSelectTicket = (ticket) => {
    setSelectedTicket(ticket);
    setView("detail");
  };

  const handleCloseDetail = () => {
    setSelectedTicket(null);
    setView("list");
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎫 Customer Support Ticket System</h1>
          <button 
            className="btn-primary"
            onClick={() => setShowCreateForm(true)}
          >
            + Create Ticket
          </button>
        </div>
      </header>

      <main className="app-main">
        {view === "list" ? (
          <TicketList
            tickets={tickets}
            onSelectTicket={handleSelectTicket}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
          />
        ) : (
          <TicketDetail
            ticket={selectedTicket}
            onClose={handleCloseDetail}
            onStatusUpdate={handleStatusUpdate}
            onDelete={handleDeleteTicket}
          />
        )}
      </main>

      {showCreateForm && (
        <CreateTicketForm
          onClose={() => setShowCreateForm(false)}
          onCreateTicket={handleCreateTicket}
        />
      )}
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
