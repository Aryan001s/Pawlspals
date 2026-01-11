import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  

  return (
    <div className="page">
      <section className="hero">
        <h1>We Care Like You Do</h1>
        <p>Professional sitting, walking, and belly rubs.</p>
        <Link to="#" className="cta-button">Book a Sitter</Link>
      </section>

      <div className="container">
        <h2 className="section-title">Why Choose PawPal?</h2>
        <div className="grid">
          <div className="card">
            <h3>Trusted Sitters</h3>
            <p>Background checked and vetted dog lovers.</p>
          </div>
          <div className="card">
            <h3>Daily Photo Updates</h3>
            <p>Get cute snaps of your pup while you're away.</p>
          </div>
          <div className="card">
            <h3>Vet On Call</h3>
            <p>24/7 emergency support for peace of mind.</p>
          </div>
        </div>

        <div className="pet-counter">
          <h2>Miss your dog?</h2>
          <p>Click the puppy to pet him!</p>
          
        </div>
      </div>
    </div>
  );
};

export default Home;