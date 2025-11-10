import React from 'react';

const Footer = ({ scrollToSection }) => {
  const footerLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'project', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-logo">Kunal</h2>
        <ul className="footer-links">
          {footerLinks.map(link => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="footer-social">
          <a href="https://github.com/Kunal7725" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <i className="fa-brands fa-whatsapp"></i>
          </a>
        </div>
        <p className="footer-copy">&copy; 2025 Kunal. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;