import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "./Particle";

const education = [
  {
    qualification: "B.E. Computer Science and Engineering",
    institution: "Meenakshi Sundararajan Engineering College",
    period: "2024 — Present",
  },
  {
    qualification: "HSC",
    institution: "Fatima Matriculation Higher Secondary School, Chennai",
    period: "2022 — 2024",
    score: "92.16%",
  },
  {
    qualification: "SSLC",
    institution: "Fatima Matriculation Higher Secondary School, Chennai",
    period: "2020 — 2022",
    score: "92.00%",
  },
];

function Education() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <h1 className="page-heading">
          My <strong className="purple">Education</strong>
        </h1>
        <Row className="justify-content-center">
          <Col md={10} lg={9}>
            <div className="resume">
              {education.map((item) => (
                <article className="resume-item education-item" key={item.qualification}>
                  <h2>{item.qualification}</h2>
                  <p>{item.institution}</p>
                  <span className="resume-title">{item.period}</span>
                  {item.score && <p className="education-score">{item.score}</p>}
                </article>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Education;
