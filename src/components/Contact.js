import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      user_name: '',
      user_email: '',
      message: ''
    });
  };

  return (
    <section className="contact" id="contact">
      <p>CONTACT</p>
      <h1>Get in Touch with Us</h1>
      <div className="contact-content">
        <div className="contact-info slide-in-left">
          <p>I'm always open to discuss exciting projects and new opportunities. Let's collaborate!</p>
          <div className="contact-details">
            <div className="contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>kunal@example.com</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>+213 00 11 22 33 44</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>India, Indore</span>
            </div>
          </div>
          <div className="social-links">
            <a href="https://github.com/Kunal7725" className="social-link" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="#" className="social-link" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>
        <div className="contact-form slide-in-right">
          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Your Name" 
                required 
                name="user_name"
                value={formData.user_name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Your Email" 
                required 
                name="user_email"
                value={formData.user_email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea 
                name="message" 
                placeholder="Your Message" 
                rows="5" 
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn-send">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;