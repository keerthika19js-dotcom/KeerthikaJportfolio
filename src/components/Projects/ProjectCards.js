import React from "react";
import Card from "react-bootstrap/Card";

function ProjectCard({ name, subtitle, category, description, highlights, Icon }) {
  return (
    <Card className="project-card-view">
      <Card.Body>
        <div className="project-icon-heading">
          <Icon aria-hidden="true" />
          <span>{category}</span>
        </div>
        <Card.Title>{name}</Card.Title>
        {subtitle && <p className="project-subtitle">{subtitle}</p>}
        <Card.Text>{description}</Card.Text>
        <ul className="project-highlights">
          {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
