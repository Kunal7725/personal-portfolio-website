import React from 'react';

const Header = ({ activeSection, scrollToSection }) => {
  const navItems = [
    { id: 'home', icon: 'fa-regular fa-house', label: 'Home' },
    { id: 'about', icon: 'fa-regular fa-address-card', label: 'About' },
    { id: 'project', icon: 'fa-regular fa-folder-open', label: 'Projects' },
    { id: 'services', icon: 'fa-solid fa-code', label: 'Services' },
    { id: 'contact', icon: 'fa-regular fa-envelope', label: 'Contact' }
  ];

  return (
    <header className="header-list">
      <div className="div-list">
        <ul className="ul-list">
          {navItems.map(item => (
            <li key={item.id} className={activeSection === item.id ? 'active' : ''}>
              <i className={item.icon}></i>
              <a href={`#${item.id}`} onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;