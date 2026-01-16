import React, { useState } from "react";
import "./Tools.css";

// Import images
import javaImg from "../assets/tools/java.png";
import pythonImg from "../assets/tools/pyton.jpg";
import microsoftImg from "../assets/tools/microsoft.net.jpg";
import seleniumImg from "../assets/tools/selenium.png";
import cypressImg from "../assets/tools/cypress.png";
import postmanImg from "../assets/tools/postman.png";
import swaggerImg from "../assets/tools/swagger.jpg";
import restassuredImg from "../assets/tools/rest-assured.png";
import katalonImg from "../assets/tools/katalon.png";
import jmeterImg from "../assets/tools/jmeter.png";
import loderunnerImg from "../assets/tools/loderunner.png";
import burpsuiteImg from "../assets/tools/burpsuite.png";
import appiumImg from "../assets/tools/appium.png";
import adbImg from "../assets/tools/adb.png";
import bitriseImg from "../assets/tools/bitrise.png";
import perfectoImg from "../assets/tools/perfecto.png";
import testsigmaImg from "../assets/tools/testsigma.png";
import axeImg from "../assets/tools/axe.png";
import siteimproveImg from "../assets/tools/siteimprove.png";

const data = [
  {
    title: "Test Automation",
    tools: [
      { name: "Java", icon: javaImg },
      { name: "Python", icon: pythonImg },
      { name: ".NET", icon: microsoftImg },
      { name: "Selenium", icon: seleniumImg },
      { name: "Cypress", icon: cypressImg },
    ],
  },
  {
    title: "API Testing",
    tools: [
      { name: "Postman", icon: postmanImg },
      { name: "Swagger", icon: swaggerImg },
      { name: "REST Assured", icon: restassuredImg },
      { name: "Katalon", icon: katalonImg },
      { name: "JMeter", icon: jmeterImg },
    ],
  },
  {
    title: "Performance Testing",
    tools: [
      { name: "JMeter", icon: jmeterImg },
      { name: "LoadRunner", icon: loderunnerImg },
    ],
  },
  {
    title: "Security Testing",
    tools: [{ name: "Burp Suite", icon: burpsuiteImg }],
  },
  {
    title: "Mobile Testing",
    tools: [
      { name: "Appium", icon: appiumImg },
      { name: "ADB", icon: adbImg },
      { name: "Bitrise", icon: bitriseImg },
    ],
  },
  {
    title: "Accessibility Testing",
    tools: [
      { name: "Perfecto", icon: perfectoImg },
      { name: "Testsigma", icon: testsigmaImg },
      { name: "Axe", icon: axeImg },
      { name: "SiteImprove", icon: siteimproveImg },
    ],
  },
];

const Tools = () => {
  const [index, setIndex] = useState(0);
  const group = data[index];

  return (
    <section className="tools" id="tools">
      <h2>Tools & Technologies</h2>

      <div className="slider">
        <button
          className="arrow"
          onClick={() => setIndex((index - 1 + data.length) % data.length)}
        >
          &#8592;
        </button>

        <div className="tool-card">
          <h3>{group.title}</h3>
          <div className="tool-grid">
            {group.tools.map((tool, i) => (
              <div className="tool-item" key={i}>
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="tool-icon-img"
                />
                <p>{tool.name}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          className="arrow"
          onClick={() => setIndex((index + 1) % data.length)}
        >
          &#8594;
        </button>
      </div>
    </section>
  );
};

export default Tools;
