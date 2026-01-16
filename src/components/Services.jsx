import React from "react";
import "./Services.css";
import {
  FaSearch,
  FaRobot,
  FaCheckCircle,
  FaMobileAlt,
  FaBrain,
  FaTachometerAlt,
  FaPaintBrush,
  FaShieldAlt,
  FaServer,
  FaUniversalAccess
} from "react-icons/fa";

const services = [
  {
    title: "Exploratory Testing",
    desc: "Unscripted testing to uncover hidden defects and usability issues.",
    icon: <FaSearch />
  },
  {
    title: "Automation Testing",
    desc: "Automated test scripts for faster releases and regression coverage.",
    icon: <FaRobot />
  },
  {
    title: "Functional Testing",
    desc: "Validates software functionality against business requirements.",
    icon: <FaCheckCircle />
  },
  {
    title: "Mobile & Web Testing",
    desc: "Cross-device and cross-browser compatibility testing.",
    icon: <FaMobileAlt />
  },
  {
    title: "AI Testing",
    desc: "AI-driven test optimization and intelligent defect prediction.",
    icon: <FaBrain />
  },
  {
    title: "Performance / Load Testing",
    desc: "Ensures system stability under peak traffic and stress.",
    icon: <FaTachometerAlt />
  },
  {
    title: "UI / UX Testing",
    desc: "Improves usability, accessibility, and user satisfaction.",
    icon: <FaPaintBrush />
  },
  {
    title: "Security Testing",
    desc: "Identifies vulnerabilities and protects data integrity.",
    icon: <FaShieldAlt />
  },
  {
    title: "Device Farm Testing",
    desc: "Real-device testing across multiple OS and hardware types.",
    icon: <FaServer />
  },
  {
    title: "Accessibility Testing",
    desc: "WCAG-compliant testing for inclusive digital experiences.",
    icon: <FaUniversalAccess />
  }
];

const Services = () => {
  return (
    <section className="services" id="services">
      <h2>Our QA Services</h2>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="flip-card" key={index}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
              </div>
              <div className="flip-card-back">
                <p>{service.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
