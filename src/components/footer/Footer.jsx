import React from 'react'
import { Link } from 'react-router'
import './Footer.css'

function Footer() {
  return (
    <footer className="valtheon-footer">
      <div className="footer-container">
        <div className="footer-brand-col">
          <h2 className="footer-logo">VALTHEON</h2>
          <p className="footer-desc">
            Timeless silhouettes and modern essentials crafted with precision.
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email for exclusive drops"
              required
            />
            <button type="submit">JOIN</button>
          </form>
        </div>

        <div className="footer-links-col">
          <h4>SHOP</h4>
          <ul>
            <li>
              <Link to="/NewIn">New Arrivals</Link>
            </li>
            <li>
              <Link to="/shop?cat=men">Men's Collection</Link>
            </li>
            <li>
              <Link to="/shop?cat=women">Women's Collection</Link>
            </li>
            <li>
              <Link to="/shop?cat=kids">Children's Collection</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>CLIENT SERVICES</h4>
          <ul>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/shipping">Shipping & Returns</Link>
            </li>
            <li>
              <Link to="/size-guide">Size Guide</Link>
            </li>
            <li>
              <Link to="/faq">FAQs</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>SOCIAL</h4>
          <ul>
            <li>
              <a href="#instagram" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="#tiktok" target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
            <li>
              <a href="#pinterest" target="_blank" rel="noreferrer">
                Pinterest
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 VALTHEON. All rights reserved.</p>
        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
