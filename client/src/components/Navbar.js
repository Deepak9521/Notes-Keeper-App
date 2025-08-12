"use client"
import { Link, useNavigate, useLocation } from "react-router-dom"
import "../styles/Navbar.css"

/**
 * Navigation bar component
 * Shows different navigation options based on authentication status
 */
const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = localStorage.getItem("token")

  const handleLogout = () => {
  localStorage.removeItem("token")
  navigate("/login")
  window.location.reload()
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📝 Notes Keeper
        </Link>

        <div className="nav-menu">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`} style={{background: 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)', color: '#fff', fontWeight: 700, padding: '12px 24px', borderRadius: '8px', fontSize: '16px', border: '2px solid #6366f1'}} onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)'} onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)'}> 
                Dashboard
              </Link>
              <Link to="/note/new" className={`nav-link ${location.pathname === "/note/new" ? "active" : ""}`} style={{background: 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)', color: '#fff', fontWeight: 700, padding: '12px 24px', borderRadius: '8px', fontSize: '16px', border: '2px solid #6366f1'}} onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)'} onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)'}> 
                New Note
              </Link>
              <button onClick={handleLogout} className="nav-link logout-btn" style={{background: 'linear-gradient(90deg, #ef4444 0%, #f87171 100%)', color: '#fff', fontWeight: 700, padding: '12px 24px', borderRadius: '8px', fontSize: '16px', border: '2px solid #ef4444'}} onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)'} onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #ef4444 0%, #f87171 100%)'}> 
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${location.pathname === "/login" ? "active" : ""}`} style={{background: 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)', color: '#fff', fontWeight: 700, padding: '12px 24px', borderRadius: '8px', fontSize: '16px', border: '2px solid #6366f1'}} onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)'} onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)'}> 
                Login
              </Link>
              <Link to="/register" className={`nav-link ${location.pathname === "/register" ? "active" : ""}`} style={{background: 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)', color: '#fff', fontWeight: 700, padding: '12px 24px', borderRadius: '8px', fontSize: '16px', border: '2px solid #6366f1'}} onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)'} onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)'}> 
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
