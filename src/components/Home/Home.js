import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaCode, FaLaptopCode } from "react-icons/fa";
import Particle from "../Particle";
import Type from "./Type";

function Home() {
  return (
    <Container fluid className="home-section">
      <Particle />
      <Container className="home-content">
        <Row className="align-items-center">
          <Col md={7} className="home-header">
            <p className="home-kicker">Third-year CSE student · Chennai, India</p>
            <h1 className="heading">Hi, I’m</h1>
            <h1 className="heading-name">
              <strong className="main-name">Keerthika J</strong>
            </h1>
            <div className="home-role">
              <Type />
            </div>
            <p className="home-description">
              I build practical software solutions using modern web technologies,
              AI, and data-driven approaches. I’m aspiring to grow as a software
              engineer and full-stack developer.
            </p>
            <div className="home-actions">
              <Link className="btn btn-primary" to="/project">View Projects</Link>
              <a
                className="btn btn-outline-light"
                href="/Keerthika_J_Resume.pdf"
                download="Keerthika_J_Resume.pdf"
              >
                Download Resume
              </a>
              <Link className="home-contact-link" to="/contact">Contact Me</Link>
            </div>
            <div className="home-social-links">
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
          </Col>
          <Col md={5} className="home-visual-col">
            <div className="home-visual" aria-label="Computer science and software development">
              <div className="home-visual-label"><FaCode /> BUILD · LEARN · ITERATE</div>
              <FaLaptopCode className="home-visual-icon" aria-hidden="true" />
              <div className="home-visual-caption">
                <span>B.E. Computer Science and Engineering</span>
                <span>2024 — Present</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home;
