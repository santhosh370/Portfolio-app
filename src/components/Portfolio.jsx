import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      title: 'Train Accident Prevention',
      category: 'IoT',
      description: 'Designed an intelligent railway safety system for real-time hazard detection and track monitoring.',
      githubLink: 'https://github.com/santhosh370/train-project.git'
    },
    {
      title: 'Coal Miners Safety Monitoring System',
      category: 'IoT',
      description: 'Developed a real-time safety monitoring system for underground mining environments.',
      githubLink: 'https://github.com/santhosh370/coal-miners.git'
    },
    {
      title: 'Blind Assistive System',
      category: 'IoT',
      description: 'Developed an assistive system to help visually impaired individuals navigate safely.',
      githubLink: 'https://github.com/santhosh370/blind-shoe.git'
    }
  ];

  const handleProjectLink = (githubLink) => {
    // Open GitHub link in new tab
    window.open(githubLink, '_blank', 'noopener,noreferrer');
  };

  const handleViewDetails = (projectTitle) => {
    // You can expand this to show more details or open a modal
    alert(`Viewing details for: ${projectTitle}`);
  };

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2 className="section-title">Latest <span>Project</span></h2>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-img">
                <div className="img-placeholder">
                  <i className='bx bx-folder-open'></i>
                  <span>{project.category}</span>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-buttons">
                  <button 
                    className="project-link-btn"
                    onClick={() => handleProjectLink(project.githubLink)}
                    title={`View ${project.title} on GitHub`}
                  >
                    <i className='bx bx-link-external'></i> View on GitHub
                  </button>
                  
                  <button 
                    className="project-details-btn"
                    onClick={() => handleViewDetails(project.title)}
                  >
                    <i className='bx bx-info-circle'></i> View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;