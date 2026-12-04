
import React from "react";

function About() {
  return (
    <section className="about section" id="about">

      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-container">

        <div className="about-card">
          <h3>Who Am I?</h3>

          <p>
            Hello! I'm Rutik Ganesh Dinde, a passionate
            Java Full Stack Developer. I have completed
            my Bachelor of Computer Applications (BCA).
          </p>

          <p>
            I enjoy developing web applications and
            learning new technologies. My goal is to
            build scalable, responsive and user-friendly
            applications.
          </p>

          <p>
            I work with Java, Spring Boot, React.js,
            JavaScript and MySQL.
          </p>

          <a href="#contact" className="primary-btn">
            Let's Connect
          </a>
        </div>

        <div className="about-details">

          <div className="detail-card">
            <h3>Education</h3>
            <p>Bachelor of Computer Applications (BCA)</p>
            <span>Graduation Year: 2025</span>
          </div>

          <div className="detail-card">
            <h3>Career Interest</h3>
            <p>Java Full Stack Development</p>
            <span>Frontend + Backend Development</span>
          </div>

          <div className="detail-card">
            <h3>My Goal</h3>
            <p>Build Professional Web Applications</p>
            <span>Continuous Learning & Growth</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
