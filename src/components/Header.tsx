import { Search, Bell, Menu, User } from 'lucide-react'
import './Header.css'

interface HeaderProps {
  onMenuClick: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="logo">
          <svg viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-icon">
            <path d="M8.3 6.5v10.2c0 .5.4.9.9.9h6.3c.5 0 .9-.4.9-.9V6.5c0-.5-.4-.9-.9-.9h-6.3c-.5 0-.9.4-.9.9zM20.6 3.8v13.7c0 .5.4.9.9.9h4.8c.5 0 .9-.4.9-.9V3.8c0-.5-.4-.9-.9-.9h-4.8c-.5 0-.9.4-.9.9zm5.7 0c0-.5.4-.9.9-.9h4.8c.5 0 .9.4.9.9v13.7c0 .5-.4.9-.9.9h-4.8c-.5 0-.9-.4-.9-.9V3.8zM36.6 6.5v10.2c0 .5.4.9.9.9h6.3c.5 0 .9-.4.9-.9V6.5c0-.5-.4-.9-.9-.9h-6.3c-.5 0-.9.4-.9.9zM48.9 3.8v13.7c0 .5.4.9.9.9h4.8c.5 0 .9-.4.9-.9V3.8c0-.5-.4-.9-.9-.9h-4.8c-.5 0-.9.4-.9.9zM54.6 6.5v10.2c0 .5.4.9.9.9h6.3c.5 0 .9-.4.9-.9V6.5c0-.5-.4-.9-.9-.9h-6.3c-.5 0-.9.4-.9.9zM66.9 3.8v13.7c0 .5.4.9.9.9h4.8c.5 0 .9-.4.9-.9V3.8c0-.5-.4-.9-.9-.9h-4.8c-.5 0-.9.4-.9.9zm11.4 2.7V17c0 .5.4.9.9.9h4.8c.5 0 .9-.4.9-.9V3.8c0-.5-.4-.9-.9-.9h-4.8c-.5 0-.9.4-.9.9 0 0 0 0 0 0v2.7z" fill="#FF0000"/>
            <path d="M78.3 6.5v7.3l3.8-3.6c.4-.4.5-.6.5-1.1 0-.4-.1-.7-.5-1.1-.4-.4-.9-.5-1.5-.5-.5 0-1 .1-1.5.5l-3.1 3.1V4.4c0-.5-.4-.9-.9-.9h-.5c-.5 0-.9.4-.9.9v12.7c0 .5.4.9.9.9h.5c.5 0 .9-.4.9-.9V11l3.1 3.1c.5.4 1 .5 1.5.5.6 0 1.1-.2 1.5-.5.4-.4.5-.7.5-1.1 0-.5-.2-.8-.5-1.1l-4-3.7z" fill="#FF0000"/>
          </svg>
          <span className="logo-text">VideoStream</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <input type="text" placeholder="Rechercher" className="search-input" />
          <button className="search-btn">
            <Search size={20} />
          </button>
        </div>
      </div>

      <div className="header-right">
        <button className="icon-btn">
          <Bell size={24} />
        </button>
        <button className="user-btn">
          <User size={24} />
        </button>
      </div>
    </header>
  )
}
