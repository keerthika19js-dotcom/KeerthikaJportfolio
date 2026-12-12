import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import ProjectCard from "./ProjectCards";
import {
  FiActivity,
  FiAnchor,
  FiClock,
  FiCreditCard,
  FiDatabase,
  FiShield,
  FiUsers,
} from "react-icons/fi";

const projects = [
  {
    name: "SPILLX",
    category: "AI-powered maritime monitoring",
    description:
      "AI-powered maritime platform that detects oil spills using SAR imagery, traces their origin, and correlates AIS data to identify and investigate suspicious vessels.",
    highlights: ["SAR imagery", "AIS data", "Oil spill detection", "Vessel investigation"],
    Icon: FiAnchor,
  },
  {
    name: "PBRS",
    subtitle: "Privacy Blast Radius Simulator",
    description:
      "Privacy-focused platform to map data flows, simulate breaches, analyze blast radius, and assess potential data exposure.",
    highlights: ["Privacy", "Data flow visualization", "Breach simulation", "Exposure analysis"],
    Icon: FiShield,
  },
  {
    name: "SkillBridge",
    description: "Peer-to-peer learning platform designed to support collaborative learning.",
    highlights: ["Peer-to-peer learning", "Collaboration"],
    Icon: FiUsers,
  },
  {
    name: "FarmEz",
    description: "Smart farm management web application developed for Smart India Hackathon.",
    highlights: ["Smart farming", "Web application"],
    Icon: FiActivity,
  },
  {
    name: "ATM Simulation",
    description: "Python-based banking simulation system.",
    highlights: ["Python", "Banking simulation"],
    Icon: FiCreditCard,
  },
  {
    name: "DataClock",
    description:
      "Automated Personal Data Expiry Tracking — a research project focused on managing personal data lifecycle and identifying when data should be reviewed or expired.",
    highlights: ["Data lifecycle", "Review and expiry"],
    Icon: FiClock,
  },
  {
    name: "SeverityGuard-FL",
    description: "Explainable Federated Learning for Data Breach Forecasting.",
    highlights: ["Explainable AI", "Federated learning"],
    Icon: FiDatabase,
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Selected <strong className="purple">Projects</strong>
        </h1>
        <p className="project-intro">
          Academic, research, and collaborative projects I have worked on.
        </p>
        <Row className="justify-content-center">
          {projects.map((project) => (
            <Col md={6} lg={4} key={project.name} className="project-card">
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
