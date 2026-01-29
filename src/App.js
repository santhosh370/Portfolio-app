import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text animation effect
  useEffect(() => {
    const typed = new Promise((resolve) => {
      const texts = ['Engineering Student', 'IoT Developer', 'Web Developer', 'Tech Enthusiast'];
      let textIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      const textElement = document.querySelector('.multiple-text');

      const type = () => {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
          textElement.textContent = currentText.substring(0, charIndex - 1);
          charIndex--;
        } else {
          textElement.textContent = currentText.substring(0, charIndex + 1);
          charIndex++;
        }

        if (!isDeleting && charIndex === currentText.length) {
          isDeleting = true;
          setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          textIndex = (textIndex + 1) % texts.length;
          setTimeout(type, 500);
        } else {
          setTimeout(type, isDeleting ? 50 : 100);
        }
      };

      if (textElement) {
        setTimeout(type, 1000);
      }
      resolve();
    });

    return () => typed.then(() => {});
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2024 Santhosh Kumar R. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;