import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: 'bx bx-code-alt',
      title: 'Web Development',
      description: 'Building responsive and modern web applications using React, Node.js, and modern web technologies.'
    },
    {
      icon: 'bx bx-palette',
      title: 'UI/UX Design',
      description: 'Creating user-friendly interfaces and engaging user experiences with modern design principles.'
    },
    {
      icon: 'bx bx-chip',
      title: 'IoT Solutions',
      description: 'Developing smart IoT systems and embedded solutions for real-world applications.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title">Our <span>Services</span></h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="btn">Read More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;