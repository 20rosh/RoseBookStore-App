import React from 'react';
import Container from 'react-bootstrap/Container';
import './Header.css'
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import Nav from 'react-bootstrap/Nav';
import 'bootstrap/dist/css/bootstrap.min.css';

function Header() {
  const navLinks = [
    { label: 'Books', to: '/books' },
    { label: 'Add Book', to: '/add-book' },
    { label: 'About', to: '/about' },
  ];

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="book-navbar shadow">
      <Container>
        {/* Brand Logo */}
        <Navbar.Brand className="fw-bold">
          📚 ROSE BookStore
        </Navbar.Brand>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="book-navbar" />

        <Navbar.Collapse id="book-navbar">
          {/* Navigation Links */}
          <Nav className="header-links ms-auto">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `header-link${isActive ? ' is-active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;