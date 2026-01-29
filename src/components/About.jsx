import React from 'react';
import './About.css';
import santhoshImage from '../assets/image.jpeg'; // Import your image

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="about-content">
          <div className="about-img">
            <div className="img-wrapper">
              {/* Add your image here */}
              <img 
                src={santhoshImage} 
                alt="Santhosh Kumar R" 
                className="profile-image"
              />
            </div>
          </div>
          
          <div className="about-text">
            <h3>Engineering Student & <span>Tech Enthusiast</span></h3>
            <p>
              I'm Santhosh, an engineering student passionate about building smart,
              embedded systems, and software development, including smart
              navigation and assistive systems. I enjoy learning new technologies, solving
              real-world problems, and creating user-friendly applications. My expertise
              spans across frontend development, backend systems, and hardware
              integration.
            </p>
            <button className="btn">Read More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;