import React, { useContext } from 'react';
import { MobileMenuContext } from '../context/MobileMenuContext';
import { Logo } from './Logo';

export const Header = () => {
  const { isOpen, toggle } = useContext(MobileMenuContext);

  return (
    <header className="header">
      <div className="container nav-container">
        <Logo />
        <nav className={`nav ${isOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#home" onClick={toggle}>Home</a></li>
            <li><a href="#about" onClick={toggle}>About</a></li>
            <li><a href="#solutions" onClick={toggle}>Solutions</a></li>
            <li><a href="#impact" onClick={toggle}>Impact</a></li>
            <li><a href="#contact" onClick={toggle}>Contact</a></li>
          </ul>
        </nav>
        <button className="mobile-toggle" onClick={toggle} aria-label="Toggle menu">
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
};