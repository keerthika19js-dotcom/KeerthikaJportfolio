import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Particle from "../Particle";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row className="justify-content-center">
          <Col lg={9}>
            <h1 className="page-heading">
              About <strong className="purple">Me</strong>
            </h1>
            <Card className="quote-card-view about-card">
              <Card.Body>
                <p>
                  I’m Keerthika J, a third-year B.E. Computer Science and
                  Engineering student at Meenakshi Sundararajan Engineering
                  College in Chennai.
                </p>
                <p>
                  I’m aspiring to build a career in Software Engineering and
                  Full-Stack Development. I have hands-on experience with web
                  applications, end-to-end projects, and team-based development.
                  My interests also include Artificial Intelligence, Machine
                  Learning, Data Science, and Data Analysis.
                </p>
                <p>
                  I enjoy problem-solving and learning through building. I work
                  with JavaScript, Node.js, Python, Java, C/C++, MongoDB, and
                  Machine Learning, and I’m strengthening my software
                  development and GitHub workflow skills.
                </p>
                <p className="about-closing">
                  My goal is to create reliable, useful software with a focus on
                  the people who use it.
                </p>
              </Card.Body>
            </Card>
            <div className="about-career">
              <h2 className="project-heading">
                Career <strong className="purple">Direction</strong>
              </h2>
              <Row>
                <Col md={6}>
                  <div className="about-interest">Software Engineering</div>
                </Col>
                <Col md={6}>
                  <div className="about-interest">Full-Stack Development</div>
                </Col>
              </Row>
              <p className="about-also-interested">
                Also interested in: Artificial Intelligence, Machine Learning,
                Data Science, and Data Analysis.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default About;
