import Container from 'react-bootstrap/Container';
import './Header.css';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import Nav from 'react-bootstrap/Nav';
import { useContext, useState } from "react";
import usersContext from "../ultis/UserContext.js";
import CartLink from "./Cart.jsx";

function Header() {
  const data = useContext(usersContext);
  const [expanded, setExpanded] = useState(false);

  const navLinks = [
    { label: 'Books', to: '/' },
    { label: 'Add Book', to: '/add-book' },
    {label : 'Cart', to: '/cart'},
    { label: 'About', to: '/about' },
  ];

  return (
    <Navbar
      expand="lg"
      bg="dark"
      variant="dark"
      className="book-navbar shadow"
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container>
        {/* Brand Logo */}
        <span className="header-user">{data?.loggedInUser || 'Guest'}</span>
        <Navbar.Brand className="fw-bold">
          📚 ROSE BookStore
        </Navbar.Brand>
        <CartLink />
        <Navbar.Toggle aria-controls="book-navbar" />
        <Navbar.Collapse id="book-navbar">
          <Nav className="header-links ms-auto">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setExpanded(false)}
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
