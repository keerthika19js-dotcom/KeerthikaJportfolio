import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <Container fluid className="footer">
      <Row>
        <Col md={4} className="footer-copywright">
          <h3>Keerthika J · Chennai, India</h3>
        </Col>
        <Col md={4} className="footer-copywright">
          <h3>© {year} Keerthika J</h3>
        </Col>
        <Col md={4} className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="https://github.com/keerthika19js"
                aria-label="Keerthika J on GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://linkedin.com/in/keerthika-jeyanth"
                aria-label="Keerthika J on LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
