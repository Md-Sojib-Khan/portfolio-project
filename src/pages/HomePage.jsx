import React from 'react';
import Home from './Home';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';

const HomePage = () => {
  return (
    <div className="pt-16">
      {/* Home/Hero Section */}
      <section id="home" className="min-h-screen">
        <Home></Home>
      </section>

      {/* About Section */}
      <section id="about">
        <About></About>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <Projects></Projects>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact></Contact>
      </section>
    </div>
  );
};

export default HomePage;