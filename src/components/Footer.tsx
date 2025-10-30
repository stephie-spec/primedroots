import React from 'react';

export const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>Primed Roots</h3>
          <p>Transforming food waste into nutrition. Ending hunger through sustainable roots.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#solutions">Solutions</a></li>
            <li><a href="#impact">Impact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>hello@primedroots.org</li>
            <li>+123-456-789</li>
          </ul>
        </div>
      </div>
      <div className="copyright">
        © 2025 Primed Roots. All rights reserved.
      </div>
    </div>
  </footer>
);