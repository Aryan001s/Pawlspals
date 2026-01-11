import React from 'react';

const About = () => {
  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <img 
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=600" 
            alt="Team" 
            style={{ width: '100%' }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '15px' }}>About PawPal</h2>
          <p style={{ marginBottom: '15px' }}>
            Founded in 2024, PawPal started with a simple mission: to treat every dog as if they were our own.
          </p>
          <p>
            We are a team of certified trainers, vet technicians, and passionate animal lovers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;