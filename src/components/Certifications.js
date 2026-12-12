import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "./Particle";

const certifications = [
  { title: "Data Science for Engineers", issuer: "NPTEL", distinction: "ELITE" },
  { title: "Machine Learning", issuer: "NPTEL", distinction: "ELITE" },
  { title: "Ethical Hacking", issuer: "NPTEL", distinction: "ELITE" },
  { title: "MongoDB Basics for Students", issuer: "MongoDB" },
  { title: "Computer on Office Automation (COA)" },
  { title: "Typewriting — English and Tamil, Senior Grade" },
  { title: "Hindi Certification", issuer: "Dakshina Bharat Hindi Prachar Sabha" },
];

function Certifications() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <h1 className="page-heading">
          My <strong className="purple">Certifications</strong>
        </h1>
        <Row className="justify-content-center">
          <Col md={10} lg={9}>
            <div className="resume">
              {certifications.map(({ title, issuer, distinction }) => (
                <article className="resume-item certification-item" key={title}>
                  <h2>{title}</h2>
                  {issuer && <p>{issuer}</p>}
                  {distinction && <span className="resume-title">{distinction}</span>}
                </article>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Certifications;
