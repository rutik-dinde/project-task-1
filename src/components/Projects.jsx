
import React from "react";

function Projects() {

  const projects = [
    {
      title: "Employee Management System",
      description: "A web application to manage employee records, attendance and salary details.",
      tech: "Java, MySQL, JDBC"
    },
    {
      title: "E-Commerce Application",
      description: "An online shopping application with product management and user functionality.",
      tech: "React, Spring Boot, MySQL"
    },
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio to showcase my skills and development projects.",
      tech: "React, JavaScript, CSS"
    }
  ];

  return (
    <section className="projects section" id="projects">

      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-icon">
              0{index + 1}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech}
            </div>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
