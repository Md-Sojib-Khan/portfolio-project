// pages/ProjectDetails.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Code, Zap, Target, Lightbulb } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  
  const projects = {
    1: {
      title: 'Movie Master Pro',
      description: 'A comprehensive movie database and streaming platform that provides users with access to thousands of movies, TV shows, and documentaries. Features include personalized recommendations, advanced search filters, and user watchlists.',
      longDescription: 'Movie Master Pro is built with a focus on user experience and performance. The platform integrates with multiple movie APIs to provide comprehensive data while maintaining a sleek, modern interface. Users can create accounts, save favorites, and get personalized recommendations based on their viewing history.',
      image: 'https://i.ibb.co.com/FL1x289b/movie-banner.png',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'TMDB API', 'React Router', 'Context API'],
      liveLink: 'https://movie-master-pro-a292e.web.app/',
      githubLink: 'https://github.com/username/movie-master',
      challenges: [
        'Handling real-time data synchronization across multiple devices',
        'Optimizing performance with large datasets from API',
        'Implementing secure user authentication and authorization',
        'Managing state for complex user interactions',
      ],
      improvements: [
        'Add social features for sharing watchlists',
        'Implement video streaming capabilities',
        'Create mobile app version using React Native',
        'Add AI-based recommendation engine',
      ],
      features: [
        'Real-time movie database with thousands of titles',
        'User authentication and personalized profiles',
        'Advanced search with multiple filters',
        'Watchlist and rating system',
        'Responsive design across all devices',
      ],
    },
    2: {
      title: 'Cyber IT Park',
      description: 'Modern IT services platform showcasing digital solutions with interactive components and smooth animations. Designed to represent a cutting-edge IT company with focus on innovation and technology.',
      longDescription: 'Cyber IT Park demonstrates modern web development practices with a focus on performance and user engagement. The platform features interactive elements, smooth animations, and a fully responsive design that works seamlessly across all devices.',
      image: 'https://i.ibb.co.com/xqfvwJw1/cyber-it-park-banner.png',
      technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Vercel', 'GSAP'],
      liveLink: 'https://cyber-it-park.vercel.app/',
      githubLink: 'https://github.com/username/cyber-it-park',
      challenges: [
        'Implementing complex animations without sacrificing performance',
        'TypeScript integration and type safety across the project',
        'SEO optimization for better search engine ranking',
        'Server-side rendering configuration for optimal performance',
      ],
      improvements: [
        'Add blog section with CMS integration',
        'Implement multilingual support',
        'Add dark mode toggle',
        'Create admin dashboard for content management',
      ],
      features: [
        'Smooth animations and transitions',
        'Fully responsive design',
        'Performance optimized with Next.js',
        'Modern UI/UX design principles',
        'Type-safe development with TypeScript',
      ],
    },
    3: {
      title: 'GreenNest Plant Care',
      description: 'E-commerce platform for plant enthusiasts offering plants, gardening tools, and comprehensive care guides. Features include plant care tracking, seasonal recommendations, and secure online shopping.',
      longDescription: 'GreenNest combines e-commerce functionality with educational resources for plant lovers. The platform helps users track plant care schedules, get personalized recommendations, and purchase everything they need for their indoor garden.',
      image: 'https://i.ibb.co.com/60Df6PCC/greenest-plant-care-banner.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'JWT'],
      liveLink: 'https://greennest-plant-care-bd.web.app/',
      githubLink: 'https://github.com/username/greennest',
      challenges: [
        'Implementing secure payment gateway integration',
        'Managing inventory and order processing in real-time',
        'Creating user-friendly plant care tracking system',
        'Handling image uploads and optimization',
      ],
      improvements: [
        'Add plant disease detection using AI',
        'Implement subscription service for plant care products',
        'Create AR feature for visualizing plants in user space',
        'Add community features for plant enthusiasts',
      ],
      features: [
        'Full e-commerce functionality with secure payments',
        'Plant care schedule tracking and reminders',
        'Educational resources and care guides',
        'User reviews and ratings system',
        'Responsive design for mobile and desktop',
      ],
    },
  };

  const project = projects[id] || projects[1];

  return (
    <div className="pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-8">
        <Link
          to="/projects"
          className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Projects
        </Link>
      </div>

      {/* Project Hero */}
      <section className="py-12 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              {project.title}
            </h1>
            <p className="text-gray-600 text-lg mb-8">{project.description}</p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
              >
                <ExternalLink size={20} />
                <span>Live Demo</span>
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Github size={20} />
                <span>View Code</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Image */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div>
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Code className="text-emerald-600 mr-3" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800">Technology Stack</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-white text-emerald-700 px-4 py-2 rounded-lg font-medium shadow-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Target className="text-emerald-600 mr-3" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800">Key Features</h2>
                </div>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Zap className="text-emerald-600 mr-3" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800">Challenges & Solutions</h2>
                </div>
                <div className="space-y-4">
                  {project.challenges.map((challenge, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-md">
                      <p className="text-gray-700">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <Lightbulb className="text-emerald-600 mr-3" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800">Future Improvements</h2>
                </div>
                <div className="space-y-4">
                  {project.improvements.map((improvement, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4"
                    >
                      <p className="text-gray-700">{improvement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Description */}
          <div className="max-w-6xl mx-auto mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Project Overview</h2>
              <p className="text-gray-700 leading-relaxed">{project.longDescription}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;