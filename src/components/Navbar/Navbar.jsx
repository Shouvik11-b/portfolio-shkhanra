import React from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="home" className="nav-logo" smooth={true} duration={500}>
          Your Name
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="about" smooth={true} duration={500}>About</Link>
          </li>
          <li className="nav-item">
            <Link to="projects" smooth={true} duration={500}>Projects</Link>
          </li>
          <li className="nav-item">
            <Link to="skills" smooth={true} duration={500}>Skills</Link>
          </li>
          <li className="nav-item">
            <Link to="contact" smooth={true} duration={500}>Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
