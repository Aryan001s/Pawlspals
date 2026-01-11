import React from 'react';

const Services = () => {
  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h2 className="section-title">Our Services</h2>
      <div className="grid">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=400" alt="Walking" />
          <h3>Dog Walking</h3>
          <p>30 or 60 minute walks in local parks.</p>
          <h4>$20/walk</h4>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400" alt="Sitting" />
          <h3>Overnight Sitting</h3>
          <p>We stay at your home for comfort.</p>
          <h4>$60/night</h4>
        </div>
        <div className="card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBoE7ABRho0h40k0yJF7X7r6-EwV9zBz7_og&s" alt="Grooming" />
          <h3>Basic Grooming</h3>
          <p>Baths, brushing, and nail trims.</p>
          <h4>$40/session</h4>
        </div>
      </div>
    </div>
  );
};

export default Services;