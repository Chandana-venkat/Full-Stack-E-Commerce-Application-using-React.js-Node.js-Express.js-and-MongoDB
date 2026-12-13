import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintrest_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="Shopper logo" />
        <p>SHOPPER</p>
      </div>

      <ul className="footer-links">
        <li><Link to="/company">Company</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/offices">Offices</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="footer-social-icons">
        <a href="https://www.instagram.com/"
          target="_blank" rel="noopener noreferrer"
          className="footer-icons-container">
          <img src={instagram_icon} alt="Instagram" />
        </a>

        <a href="https://www.pinterest.com/"
          target="_blank" rel="noopener noreferrer"
          className="footer-icons-container">
          <img src={pintrest_icon} alt="Pinterest" />
        </a>

        <a href="https://www.whatsapp.com/"
          target="_blank" rel="noopener noreferrer"
          className="footer-icons-container">
          <img src={whatsapp_icon} alt="WhatsApp" />
        </a>
      </div>

      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2023 - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer