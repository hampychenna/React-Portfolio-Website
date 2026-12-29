import React from "react";

function Projects() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "Created a personal portfolio website using HTML, CSS, Python and FastAPI to display personal details, skills and projects.",
      technologies: ["HTML", "CSS", "Python", "FastAPI"]
    },
    {
      title: "Anomaly Detection in Surveillance Footage Using Deep Learning",
      description:
        "Developed an anomaly detection system using CNN and Autoencoders. Used OpenCV for video processing and TensorFlow for deep learning.",
      technologies: ["Python", "CNN", "Autoencoders", "OpenCV", "TensorFlow"]
    },
    {
      title: "Bus Ticket Booking Application",
      description:
        "Developed a bus ticket booking application with bus searching and seat booking features.",
      technologies: ["Python", "FastAPI", "MySQL"]
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">My Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <h4>Technologies Used</h4>

            <div className="project-technologies">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;