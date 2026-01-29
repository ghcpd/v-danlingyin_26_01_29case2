import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import TicketList from './pages/TicketList'
import TicketDetail from './pages/TicketDetail'
import CreateTicket from './pages/CreateTicket'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<TicketList />} />
        <Route path="ticket/:id" element={<TicketDetail />} />
        <Route path="create" element={<CreateTicket />} />
      </Route>
    </Routes>
  )
}

export default App
