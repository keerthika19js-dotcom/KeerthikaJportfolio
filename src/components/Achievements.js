import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Particle from "./Particle";

function Achievements() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <h1 className="page-heading">
          Coding &amp; <strong className="purple">Achievements</strong>
        </h1>
        <Row className="justify-content-center">
          <Col md={6} lg={5} className="achievement-column">
            <Card className="quote-card-view achievement-card">
              <Card.Body>
                <h2>Coding Practice</h2>
                <div className="coding-achievement">
                  <strong>20+</strong>
                  <span>LeetCode problems solved</span>
                </div>
                <div className="coding-achievement">
                  <strong>95+</strong>
                  <span>Neopat problems solved in Java and C</span>
                </div>
                <p>
                  <strong>ML in Neopat:</strong> Data preprocessing, statistical
                  analysis, and machine learning algorithms.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={5} className="achievement-column">
            <Card className="quote-card-view achievement-card">
              <Card.Body>
                <h2>Activities</h2>
                <ul className="achievement-list">
                  <li>Participated in 6-hour hackathons at Saveetha College and Jerusalem College.</li>
                  <li>Project Management Intern at Simplzone; ongoing 1-year internship certificate.</li>
                </ul>
                <Link className="btn btn-primary" to="/certifications">
                  View Certifications
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Achievements;
