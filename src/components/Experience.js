import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "./Particle";

const roles = [
  {
    title: "Project Management Intern",
    organization: "Simplzone",
    period: "Current",
    details: [
      "Contributing to a Project Management System for managing projects, tasks, files, and team activities.",
      "Developed a responsive resume webpage.",
    ],
  },
  {
    title: "Artificial Intelligence Intern",
    organization: "Eagle-HiTech Softclou Pvt. Ltd.",
    details: [
      "Gained exposure to AI concepts and assisted in implementing basic AI-based systems.",
      "Collaborated in a team environment, enhancing communication and professional skills.",
    ],
  },
];

function Experience() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <h1 className="page-heading">
          Experience &amp; <strong className="purple">Internships</strong>
        </h1>
        <Row className="resume justify-content-center">
          {roles.map((role) => (
            <Col md={10} lg={9} key={role.organization}>
              <article className="resume-item">
                <h2 className="resume-role-title">{role.title}</h2>
                <h3 className="resume-organization">{role.organization}</h3>
                <span className="resume-title">{role.period || "Internship"}</span>
                <ul>
                  {role.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Experience;
