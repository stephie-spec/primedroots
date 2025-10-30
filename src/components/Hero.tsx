import React from 'react';

export const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-bg">
      <div className="overlay"></div>
      <img 
        src="https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" 
        alt="Farmer harvesting fresh produce"
      />
    </div>
    <div className="container hero-content">
      <h1>Primed Roots</h1>
      <p className="tagline">Turning Food Waste into Nutritious Meals for All</p>
      <div className="hero-cta">
        <a href="#contact" className="btn primary">Partner With Us</a>
        <a href="#solutions" className="btn secondary">See Our Work</a>
      </div>
    </div>
  </section>
);