import React from "react";
import "../styles/style.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-left">
            <h2 className="about-title">Why Choose Explore India?</h2>

            <div className="about-text fade-in-left">
              <p>
                We are a leading tourism company offering unforgettable travel
                experiences across India. From the majestic Himalayas to the
                beautiful beaches of Goa, we ensure every journey is
                comfortable, affordable, and truly memorable.
              </p>

              <p>
                Our experienced team carefully designs each package to give you
                the perfect mix of adventure, relaxation, and cultural
                exploration so you can travel stress-free and create lifelong
                memories.
              </p>
            </div>
          </div>

          <div className="about-cards fade-in-right">
            <div className="about-card">
              <h5>50+ Destinations</h5>
              <p>Explore India’s most beautiful and hidden gems.</p>
            </div>

            <div className="about-card">
              <h5>Affordable Packages</h5>
              <p>Best travel deals without compromising quality.</p>
            </div>

            <div className="about-card">
              <h5>5-Star Service</h5>
              <p>Customer satisfaction is our top priority.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
