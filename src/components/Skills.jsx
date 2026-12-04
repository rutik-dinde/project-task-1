
import React from "react";

function Skills() {

  const skills = [
    { name: "Java", level: "Core Java & OOP" },
    { name: "Spring Boot", level: "Backend Development" },
    { name: "React.js", level: "Frontend Development" },
    { name: "JavaScript", level: "Programming" },
    { name: "MySQL", level: "Database Management" },
    { name: "HTML & CSS", level: "Web Designing" }
  ];

  return (
    <section className="skills section" id="skills">

      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-number">
              0{index + 1}
            </div>

            <h3>{skill.name}</h3>

            <p>{skill.level}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
