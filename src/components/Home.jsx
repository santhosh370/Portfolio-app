import React from 'react';
import './Home.css';
import image from '../assets/image.jpeg';

const Home = () => {
  const handleDownloadCV = () => {
    // Use the public folder path
    const pdfUrl = process.env.PUBLIC_URL + '/CV.pdf';
    window.open(pdfUrl, '_blank');
    
    // OR for direct download:
    // const link = document.createElement('a');
    // link.href = pdfUrl;
    // link.download = 'Santhosh_Kumar_CV.pdf';
    // link.click();
  };

  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Hello, It's Me</h3>
        <h1>Santhosh Kumar R</h1>
        <h3>And I'm a <span className="multiple-text">Frontend Developer</span></h3>
        <p>
          I'm an engineering student passionate about building smart, practical technology 
          solutions. I have hands-on experience in IoT projects, embedded systems, and 
          software development.
        </p>
        <div className="social-media">
          <a href="https://www.linkedin.com/in/santhosh-kumar-r-6b78172ba?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin'></i></a>
          <a href="https://share.google/T6Y4EPOvPHJGLiG1G" target="_blank" rel="noopener noreferrer"><i className='bx bxl-github'></i></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><i className='bx bxl-twitter'></i></a>
          <a href="https://www.instagram.com/mom__little__king__142?igsh=eWN3M2w5ZDl2bjdt" target="_blank" rel="noopener noreferrer"><i className='bx bxl-instagram'></i></a>
        </div>
        <button className="btn" onClick={handleDownloadCV}>Download CV</button>
      </div>

      <div className="home-img">
        <div className="img-wrapper">
          <img 
            src={image} 
            alt="Santhosh Kumar R" 
            className="profile-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;