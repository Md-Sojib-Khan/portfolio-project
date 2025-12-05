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
      <section id="about" className="py-20 bg-white">
        <About></About>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <Projects></Projects>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <Contact></Contact>
      </section>
    </div>
  );
};

export default HomePage;