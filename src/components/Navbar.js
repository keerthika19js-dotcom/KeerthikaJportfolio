import React, { useEffect, useState } from "react";
import BootstrapNavbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Projects", "/project"],
  ["Achievements", "/achievements"],
  ["Education", "/education"],
  ["Contact", "/contact"],
];

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [sticky, setSticky] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY >= 20);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setExpanded(false);

  return (
    <BootstrapNavbar
      expanded={expanded}
      onToggle={setExpanded}
      fixed="top"
      expand="lg"
      className={sticky ? "sticky" : "navbar"}
      aria-label="Main navigation"
    >
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" onClick={closeMenu}>
          <span className="brand-initials">KJ</span>
          <span className="brand-name">Keerthika J</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="portfolio-navbar" />
        <BootstrapNavbar.Collapse id="portfolio-navbar">
          <Nav className="ms-auto">
            {navigation.map(([label, path]) => (
              <Nav.Link
                as={Link}
                to={path}
                key={path}
                active={pathname === path}
                aria-current={pathname === path ? "page" : undefined}
                onClick={closeMenu}
              >
                {label}
              </Nav.Link>
            ))}
            <div className="navbar-social-links">
              <a
                href="https://github.com/keerthika19js"
                target="_blank"
                rel="noreferrer"
                aria-label="Keerthika J on GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/keerthika-jeyanth"
                target="_blank"
                rel="noreferrer"
                aria-label="Keerthika J on LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
