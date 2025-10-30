import React from 'react';
import { CountUp } from 'use-count-up';

export const Impact = () => {
  const stats = [
    { number: 185000, label: "Meals Distributed" },
    { number: 92, label: "Tons of Food Rescued" },
    { number: 47, label: "Partner Farms" },
    { number: 312, label: "Schools Served" }
  ];

  return (
    <section className="impact" id="impact">
      <div className="container">
        <h2 className="section-title">Our <span>Impact</span></h2>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat">
              <span className="stat-number">
                <CountUp isCounting end={stat.number} duration={2.5} />+
              </span>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};