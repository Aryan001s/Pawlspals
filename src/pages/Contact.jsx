import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h2 className="section-title">Contact Us</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Pet Owner Name</label>
        <input type="text" placeholder="John Doe" required />
        
        <label>Dog's Name</label>
        <input type="text" placeholder="Buddy" required />
        
        <label>Service Needed</label>
        <select>
          <option>Dog Walking</option>
          <option>House Sitting</option>
          <option>Grooming</option>
        </select>
        
        <label>Message</label>
        <textarea rows="5" placeholder="Tell us about your pup..."></textarea>
        
        <button type="submit" className="cta-button" style={{ width: '100%' }}>Send Message</button>
      </form>
    </div>
  );
};

export default Contact;