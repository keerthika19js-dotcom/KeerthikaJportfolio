import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "./Particle";

const skillGroups = [
  { title: "Programming", skills: ["C", "C++", "Python", "Java", "JavaScript"] },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "Node.js", "React", "MERN Stack", "Vite", "Tailwind CSS"],
  },
  { title: "Database", skills: ["MongoDB", "MySQL"] },
  {
    title: "AI & Data",
    skills: ["Artificial Intelligence", "Machine Learning", "Data Science", "Data Analysis"],
  },
  {
    title: "Core Computer Science",
    skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Cloud Computing"],
  },
  { title: "Development", skills: ["Frontend–Backend Integration", "GitHub"] },
];

function Skills() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <h1 className="page-heading">
          Technical <strong className="purple">Skills</strong>
        </h1>
        <Row className="justify-content-center">
          {skillGroups.map((group) => (
            <Col md={6} lg={4} key={group.title} className="skill-group-column">
              <section className="skill-group">
                <h2>{group.title}</h2>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </section>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Skills;
