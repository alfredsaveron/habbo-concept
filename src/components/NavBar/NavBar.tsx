import './NavBar.css'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

export default function NavBar() {
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path: string) => pathname === path;

  const isCommunityActive = pathname.startsWith('/news') || pathname.startsWith('/photos') || pathname.startsWith('/rooms') || pathname.startsWith('/fansites');

  const isHabboActive = pathname.startsWith('/habbo');

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <ul className="navbar-links">
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>HOME</Link>
          </li>
          <li className={`has-dropdown ${isCommunityActive ? 'active-parent' : ''}`}>
            <Link to="#" className={isCommunityActive ? 'active' : ''}>
              COMMUNITY <ChevronDown size={14} className="dropdown-icon" />
            </Link>
            <div className="dropdown-menu">
              <Link to="/photos" className="dropdown-item">Photos</Link>
              <Link to="/rooms" className="dropdown-item">Rooms</Link>
              <Link to="/fansites" className="dropdown-item">Fansites</Link>
              <Link to="/news" className="dropdown-item">News</Link>
            </div>
          </li>
          <li><a href="https://www.habbo.com/shop" target="_blank" rel="noopener noreferrer">SHOP</a></li>
          <li className={`has-dropdown ${isHabboActive ? 'active-parent' : ''}`}>
            <Link to="#" className={isHabboActive ? 'active' : ''}>
              PLAYING HABBO <ChevronDown size={14} className="dropdown-icon" />
            </Link>
            <div className="dropdown-menu">
              <Link to="#" className="dropdown-item">What is Habbo</Link>
              <a href="https://www.habbo.com/playing-habbo/habbo-way" target="_blank" rel="noopener noreferrer" className="dropdown-item">Habbo Way</a>
              <Link to="/habbo/staff" className="dropdown-item">Habbo Staff</Link>
            </div>
          </li>
          <li><a href="https://www.habbo.com/playing-habbo/help" target="_blank" rel="noopener noreferrer">HELP</a></li>
        </ul>

        <div className="navbar-right">
        </div>

      </div>
    </nav>
  )
}
