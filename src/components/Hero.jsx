import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src="/assets/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay" />

      <div className="hero-content">
        <h1 className="headline">
          Find Your <span>Dream Home</span>
        </h1>
        <p className="subheadline">
          Explore modern listings for sale and rent in Ethiopia.
        </p>
        <a href="#listings" className="cta-button">
          Browse Properties
        </a>
      </div>

      {/* Floating icons */}
      <div className="floating-icons">
        <span className="icon icon1">🏠</span>
        <span className="icon icon2">📍</span>
        <span className="icon icon3">💰</span>
      </div>
    </section>
  );
};

export default Hero;
