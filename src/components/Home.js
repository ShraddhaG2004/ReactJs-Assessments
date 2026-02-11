import React from "react";
import banner from "../assets/banner.mp4";
import "../styles/style.css";

function Home() {
  return (
    <section id="home" className="home">
      <video autoPlay loop muted playsInline className="banner-video">
        <source src={banner} type="video/mp4" />
      </video>

      <div className="overlay"></div>

      <div className="home-content">
        <h1>
          Discover <span>Beautiful</span> Destinations <br /> Across India
        </h1>
        <p>Travel. Explore. Experience. Create unforgettable memories.</p>
        <a href="#packages" className="explore-btn">
          Explore Now
        </a>
      </div>
    </section>
  );
}

export default Home;
