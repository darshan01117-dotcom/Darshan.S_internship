import { CheckSquare2, House, ListTodo, Sparkles, Users } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="workspace">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Taskflow home">
          <span className="brand-mark">
            <CheckSquare2 size={20} strokeWidth={2.5} />
          </span>
          <span>taskflow</span>
        </a>

        <p className="nav-heading">WORKSPACE</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <House size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <ListTodo size={18} />
            <span>Tasks</span>
          </NavLink>
          <NavLink to="/students" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Users size={18} />
            <span>Students</span>
          </NavLink>
          <NavLink to="/ai" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Sparkles size={18} />
            <span>AI tools</span>
          </NavLink>
        </nav>

        <div className="sidebar-note">
          <span className="note-dot" />
          <span>Your day, in focus.</span>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <span className="topbar-label">PERSONAL WORKSPACE</span>
          <div className="profile" aria-label="Your profile">
            <span className="profile-avatar">D</span>
            <span className="profile-name">My workspace</span>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
