import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Particle from "./Particle";

function Contact() {
  return (
    <Container fluid className="about-section contact-page">
      <Particle />
      <Container>
        <h1 className="page-heading">
          Get in <strong className="purple">Touch</strong>
        </h1>
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <div className="contact-card">
              <h2>Keerthika J</h2>
              <p>Chennai, Tamil Nadu, India</p>
              <a className="contact-email" href="mailto:keerthika19.js@gmail.com">
                keerthika19.js@gmail.com
              </a>
              <div className="contact-buttons">
                <a className="btn btn-primary" href="mailto:keerthika19.js@gmail.com">
                  Email
                </a>
                <a
                  className="btn btn-primary"
                  href="https://linkedin.com/in/keerthika-jeyanth"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedinIn /> LinkedIn
                </a>
                <a
                  className="btn btn-primary"
                  href="https://github.com/keerthika19js"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
              <p className="contact-note">
                Please reach out by email; this portfolio does not use a message form.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Contact;
