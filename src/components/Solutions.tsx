import React from 'react';

const solutions = [
  {
    title: "Food Rescue Network",
    desc: "Collect surplus from farms and grocers before it spoils.",
    img: "https://images.unsplash.com/photo-1606890658317-c1b08c9d5e2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Nutrient Processing",
    desc: "Dehydrate, blend, and fortify into protein-rich meal packs.",
    img: "https://images.unsplash.com/photo-1622030243407-3dbba8d4a18d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "School Meal Programs",
    desc: "Deliver ready-to-eat meals to 10,000+ students monthly.",
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export const Solutions = () => (
  <section className="solutions" id="solutions">
    <div className="container">
      <h2 className="section-title">Our <span>Solutions</span></h2>
      <div className="solutions-grid">
        {solutions.map((sol, i) => (
          <div key={i} className="solution-card">
            <div className="solution-img">
              <img src={sol.img} alt={sol.title} />
            </div>
            <div className="solution-content">
              <h3>{sol.title}</h3>
              <p>{sol.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);