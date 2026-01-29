import { Outlet, Link, useLocation } from 'react-router-dom'

function Layout() {
  const location = useLocation()

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🎫</span>
            <h1>Support Ticket System</h1>
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              All Tickets
            </Link>
            <Link 
              to="/create" 
              className={`nav-link btn-primary ${location.pathname === '/create' ? 'active' : ''}`}
            >
              + New Ticket
            </Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Customer Support Ticket System © 2024</p>
      </footer>
    </div>
  )
}

export default Layout
