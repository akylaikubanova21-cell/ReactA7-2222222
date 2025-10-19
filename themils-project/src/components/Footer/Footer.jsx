import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className='footerFoot'>
      <div className="footerContainer">
      <div className="footerInner">
        <div className="footerLeft">
          <p>© 2025 TheMealDB — Proudly built in the UK 🇬🇧</p>
        </div>

        <div className="footerCenter">
          <img src="https://www.themealdb.com/images/logo-tcdb.png" alt="Cocktail DB" />
          <img src="https://www.themealdb.com/images/logo-tadb.png" alt="Audio DB" />
          <img src="https://www.themealdb.com/images/logo-tsdb.png" alt="Sports DB" />
        </div>

        <div className="footerRight">
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      </div>
    </footer>
  )
}

export default <Footer></Footer>