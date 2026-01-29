import TicketForm from '../components/TicketForm'

function CreateTicket() {
  return (
    <div className="create-ticket-page">
      <h2>Create New Ticket</h2>
      <p className="page-subtitle">Fill out the form below to submit a new support ticket.</p>
      <TicketForm />
    </div>
  )
}

export default CreateTicket
