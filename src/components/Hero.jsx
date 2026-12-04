
import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Rutik Dinde</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p className="description">
          I am a passionate developer who loves building
          modern web applications using Java, Spring Boot,
          React.js and MySQL.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

      </div>

      <div className="hero-image">
        <div className="profile-circle">
          RD
        </div>
      </div>

    </section>
  );
}

export default Hero;
