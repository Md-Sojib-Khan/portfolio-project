// pages/Projects.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Code } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Movie Master Pro',
      description: 'A comprehensive movie database and streaming platform with advanced filtering and user recommendations',
      image: 'https://i.ibb.co.com/FL1x289b/movie-banner.png',
      tags: ['React','Node.js', 'Express.js', 'Firebase', 'Tailwind CSS', 'API Integration'],
      liveLink: 'https://movie-master-pro-a292e.web.app/',
      githubLink: 'https://github.com/Md-Sojib-Khan/movie-master-pro-client',
      features: ['Real-time updates','Manage User Movies', 'User authentication', 'Advanced search'],
    },
    {
      id: 2,
      title: 'Cyber IT Park',
      description: 'Modern IT services platform showcasing digital solutions with interactive components',
      image: 'https://i.ibb.co.com/xqfvwJw1/cyber-it-park-banner.png',
      tags: ['Next.js', 'NextAuth.js', 'JavaScript', 'Framer Motion', 'Vercel'],
      liveLink: 'https://cyber-it-park.vercel.app/',
      githubLink: 'https://github.com/Md-Sojib-Khan/cyberit-park-client',
      features: ['Responsive design', 'Smooth animations', 'Performance optimized', 'Search and filter'],
    },
    {
      id: 3,
      title: 'GreenNest Plant Care',
      description: 'E-commerce platform for plant enthusiasts with care guides and online ordering',
      image: 'https://i.ibb.co.com/60Df6PCC/greenest-plant-care-banner.png',
      tags: ['React', 'Framer Motion', 'MongoDB', 'Payment Integration'],
      liveLink: 'https://greennest-plant-care-bd.web.app/',
      githubLink: 'https://github.com/Md-Sojib-Khan/GreenNest-plant-care-BD',
      features: ['Plant care tracker', 'View detailed information','Responsive design', 'Search and filter' ],
    },
  ];

  useEffect(() => {
    // Add animation on load
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.2}s`;
    });
  }, []);

  return (
    <div className="pt-20">
      {/* Projects Hero */}
      <section className="py-16 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          >
            My <span className="text-emerald-600">Projects</span>
          </motion.h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects. Each project represents unique
            challenges and solutions I've implemented.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="project-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                    <div className="flex space-x-2">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-emerald-600 transition-colors"
                        aria-label="Live Demo"
                      >
                        <Eye size={20} />
                      </a>
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-emerald-600 transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* View Details Button */}
                  <Link
                    to={`/projects/${project.id}`}
                    className="block w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 text-center flex items-center justify-center space-x-2"
                  >
                    <Code size={20} />
                    <span>View Project Details</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;