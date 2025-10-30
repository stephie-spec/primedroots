import React from 'react';

export const About = () => (
  <section className="about" id="about">
    <div className="container">
      <h2 className="section-title">Ending Hunger Through <span>Sustainable Roots</span></h2>
      <div className="about-grid">
        <div className="about-text">
          <h3>From Waste to Wellness</h3>
          <p>Primed Roots transforms surplus and imperfect produce into shelf-stable, nutrient-dense meals distributed to food-insecure communities.</p>
          <p>Our closed-loop system connects farmers, food banks, and schools — reducing waste while ensuring no child goes hungry.</p>
          <p className="sdg">Aligned with <strong>UN SDG 2: Zero Hunger</strong></p>
        </div>
        <div className="about-visual">
          <img 
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Community sharing meal"
          />
        </div>
      </div>
    </div>
  </section>
);