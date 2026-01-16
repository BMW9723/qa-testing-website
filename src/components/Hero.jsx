import React from "react";
import heroBg from "../assets/hero-bg.jpg";
import "./Hero.css";

const Hero = () => {

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      // Optional: highlight contact section briefly
      contactSection.classList.add("highlight");
      setTimeout(() => {
        contactSection.classList.remove("highlight");
      }, 1500);
    }
  };

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-content">
        <h1>Professional QA Testing Services</h1>
        <p>Ensuring your software is bug-free, secure, and performant.</p>
        <button onClick={scrollToContact} className="btn-hero">
          Free Consultation
        </button>
      </div>
    </section>
  );
};

export default Hero;
