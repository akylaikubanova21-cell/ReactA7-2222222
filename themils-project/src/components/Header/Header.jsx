import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="headerContainer">
      <div className="headerInner">
        <div className="logo">
          <img
            src="https://www.themealdb.com/images/logo.svg"
            alt="Site logo"
            className="logoImage"
          />
        </div>

        <nav className="navLinks">
          <Link to="/" className="navLink">Home</Link>
          <Link to="/about" className="navLink">About</Link>
           <input
          type="text"
          placeholder="Search..."
          className="searchInput"
        />
        </nav>

      </div>
    </header>
  )
}

export default Header