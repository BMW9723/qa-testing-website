import React from "react";
import "./Domains.css";
import {
  FaShoppingCart,
  FaHospital,
  FaUniversity,
  FaMoneyBillWave,
  FaBroadcastTower,
  FaFilm,
  FaCar,
  FaPlane,
  FaCloud,
  FaGamepad
} from "react-icons/fa";

const domains = [
  { name: "E-Commerce", icon: <FaShoppingCart /> },
  { name: "Healthcare", icon: <FaHospital /> },
  { name: "Education", icon: <FaUniversity /> },
  { name: "Banking & Finance", icon: <FaMoneyBillWave /> },
  { name: "Telecom", icon: <FaBroadcastTower /> },
  { name: "Media & Entertainment", icon: <FaFilm /> },
  { name: "Automotive", icon: <FaCar /> },
  { name: "Travel & Aviation", icon: <FaPlane /> },
  { name: "Cloud & SaaS", icon: <FaCloud /> },
  { name: "Gaming", icon: <FaGamepad /> }
];

const Domains = () => {
  return (
    <section className="domains" id="domains">
      <h2>Domains We Serve</h2>

      <div className="domain-grid">
        {domains.map((domain, index) => (
          <div className="domain-card" key={index}>
            <div className="domain-icon">{domain.icon}</div>
            <p>{domain.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Domains;
