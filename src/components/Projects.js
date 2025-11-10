import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      description: "Modern online store with product filtering, cart, and payment system.",
      skills: ["HTML", "CSS", "JavaScript"],
      image: "#"
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio to showcase my design and coding projects.",
      skills: ["HTML", "CSS", "Bootstrap"],
      image: "#"
    },
    {
      title: "Weather App",
      description: "Responsive app showing real-time weather data using API integration.",
      skills: ["HTML", "CSS", "API"],
      image: "#"
    },
    {
      title: "Make-My Trip clone",
      description: "Make-my Trip Clone For a Practice In React.",
      skills: ["HTML", "Tailwind", "JavaScript", "React"],
      image: "#"
    },
    {
      title: "Game Landing Page",
      description: "Landing page for a game with animations and parallax effects.",
      skills: ["HTML", "CSS", "GSAP"],
      image: "#"
    },
    {
      title: "Task Manager",
      description: "Task tracking web app with CRUD features and clean UI.",
      skills: ["HTML", "CSS", "JS"],
      image: "#"
    }
  ];

  return (
    <section className="project" id="project">
      <p>PROJECTS</p>
      <h1>Featured Work</h1>
      <hr />
      <div className="info-pro">
        <p>A showcase of my recent projects demonstrating expertise in full-stack </p>
        <p>development, modern frameworks, and creative problem-solving.</p>
      </div>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="skills">
              {project.skills.map((skill, skillIndex) => (
                <a key={skillIndex} href="#">{skill}</a>
              ))}
            </div>
            <div className="btns">
              <a href="#" className="btn"><i className="fab fa-github"></i> GitHub</a>
              <a href="#" className="btn"><i className="fas fa-external-link-alt"></i> Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;