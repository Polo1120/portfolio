import { useState } from "react";
import { certificates, projects, techStack } from "../../data/data";
import Modal from "../Modal/Modal";
import "./showcase.css";

const tabs = ["Projects", "Certificates", "Tech Stack"];

const Showcase = () => {
  const [activeTab, setActiveTab] = useState("Projects");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [visibleItems, setVisibleItems] = useState(3);
  const [showAll, setShowAll] = useState(false);

  const getCurrentArray = () => {
    if (activeTab === "Projects") return projects;
    if (activeTab === "Certificates") return certificates;
    return [];
  };

  const handleToggleItems = () => {
    const currentArray = getCurrentArray();
    if (!showAll) {
      setVisibleItems(currentArray.length);
      setShowAll(true);
    } else {
      setVisibleItems(3);
      setShowAll(false);
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setVisibleItems(3);
    setShowAll(false);
  };

  return (
    <section id="projects" className="showcase-section">
      <div className="showcase-container">
        <h2 className="showcase-title">Portfolio Showcase</h2>

        <p className="showcase-description">
          Explore my journey through projects, certifications, and tech stack.
          Each milestone reflects my continuous learning path.
        </p>

        <div className="showcase-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`tab-button ${activeTab === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid de proyectos */}
        {activeTab === "Projects" && (
          <div className="showcase-grid">
            {projects.slice(0, visibleItems).map((project) => (
              <div key={project.title} className="showcase-card">
                <img
                  src={project.image}
                  alt={project.title}
                  className="card-image"
                />
                <div className="card-content">
                  <div>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-description">{project.description}</p>
                  </div>
                  <div className="card-links">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                    >
                      Live Demo
                    </a>
                    <a href={project.details} className="card-link">
                      Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grid de certificados */}
        {activeTab === "Certificates" && (
          <div className="showcase-grid">
            {certificates.slice(0, visibleItems).map((cert) => (
              <div
                key={cert.title}
                onClick={() => {
                  setSelectedImage(cert.image);
                  setIsOpen(true);
                }}
                className="showcase-card clickable"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="card-image"
                  loading="lazy"
                />
                <div className="card-content">
                  <h3 className="card-title">{cert.title}</h3>
                </div>
              </div>
            ))}
            {selectedImage && (
              <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                imageSrc={selectedImage}
              />
            )}
          </div>
        )}

        {/* Grid de Tech Stack */}
        {activeTab === "Tech Stack" && (
          <div className="tech-grid">
            {techStack.map((tech) => (
              <div key={tech.name} className="tech-card">
                <img src={tech.icon} alt={tech.name} className="tech-icon" />
                <h3 className="tech-name">{tech.name}</h3>
              </div>
            ))}
          </div>
        )}

        {/* Botón mostrar más/menos */}
        <div className="show-more">
          {getCurrentArray().length > 3 && (
            <button onClick={handleToggleItems} className="show-more-button">
              {showAll ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
