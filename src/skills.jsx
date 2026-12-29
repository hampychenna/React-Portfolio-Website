import React from "react";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "Python",
    "SQL",
    "FastAPI",
    "MySQL"
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;