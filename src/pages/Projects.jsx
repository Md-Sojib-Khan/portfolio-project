import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, Code, Star, Zap, TrendingUp, Users, Clock, ArrowRight, Sparkles, Filter, X, ChevronRight, Heart, Share2, Bookmark, Layers, Globe, Database, Server, Cpu, Smartphone, Shield } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const projectsRef = useRef(null);
  const cardRefs = useRef([]);
  const isHovering = useRef(false);

  const projectCategories = [
    'All',
    'React',
    'Next.js',
    'Full Stack',
    'MERN',
    'Mobile',
    'E-commerce'
  ];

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
      category: 'Full Stack',
      techStack: ['React', 'Node.js', 'Firebase', 'MongoDB'],
      stats: { users: 500, rating: 4.8, complexity: 'Advanced' },
      color: 'from-purple-500 via-pink-500 to-rose-500'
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
      category: 'Next.js',
      techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Vercel'],
      stats: { users: 300, rating: 4.9, complexity: 'Intermediate' },
      color: 'from-blue-500 via-cyan-500 to-teal-500'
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
      category: 'E-commerce',
      techStack: ['React', 'MongoDB', 'Express', 'Node.js'],
      stats: { users: 250, rating: 4.7, complexity: 'Advanced' },
      color: 'from-emerald-500 via-green-500 to-lime-500'
    },
    // {
    //   id: 4,
    //   title: 'Portfolio Pro',
    //   description: 'Interactive portfolio with 3D animations and real-time effects',
    //   image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    //   tags: ['React', 'Three.js', 'GSAP', 'Framer Motion', 'Tailwind'],
    //   liveLink: '#',
    //   githubLink: '#',
    //   features: ['3D Animations', 'Interactive UI', 'Performance Optimized', 'Responsive'],
    //   category: 'React',
    //   techStack: ['React', 'Three.js', 'GSAP', 'Framer Motion'],
    //   stats: { users: 100, rating: 4.9, complexity: 'Expert' },
    //   color: 'from-amber-500 via-orange-500 to-red-500'
    // },
    // {
    //   id: 5,
    //   title: 'AI Chat Assistant',
    //   description: 'Intelligent chatbot with natural language processing capabilities',
    //   image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    //   tags: ['Python', 'OpenAI', 'FastAPI', 'React', 'WebSockets'],
    //   liveLink: '#',
    //   githubLink: '#',
    //   features: ['Real-time Chat', 'AI Responses', 'Context Memory', 'Multi-language'],
    //   category: 'Full Stack',
    //   techStack: ['Python', 'React', 'FastAPI', 'OpenAI'],
    //   stats: { users: 150, rating: 4.6, complexity: 'Advanced' },
    //   color: 'from-indigo-500 via-purple-500 to-pink-500'
    // },
    // {
    //   id: 6,
    //   title: 'TaskFlow Mobile',
    //   description: 'Productivity app with collaborative features and real-time sync',
    //   image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    //   tags: ['React Native', 'Firebase', 'Redux', 'Expo'],
    //   liveLink: '#',
    //   githubLink: '#',
    //   features: ['Offline Mode', 'Team Collaboration', 'Real-time Sync', 'Analytics'],
    //   category: 'Mobile',
    //   techStack: ['React Native', 'Firebase', 'Redux'],
    //   stats: { users: 200, rating: 4.8, complexity: 'Intermediate' },
    //   color: 'from-blue-600 via-indigo-600 to-purple-600'
    // }
  ];

  const filteredProjects = filter === 'All' 
    ? (showAllProjects ? projects : projects.slice(0, 3))
    : projects.filter(p => p.category === filter);

  useEffect(() => {
    // Clean up previous animations
    cardRefs.current.forEach(card => {
      if (card && card.animation) {
        card.animation.kill();
      }
    });

    // GSAP Scroll Animations
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Card hover effects - FIXED: Using requestAnimationFrame for smoother animation
      cardRefs.current.forEach((card, i) => {
        if (card) {
          const cardEl = card;
          
          // Store animation references
          cardEl.hoverAnimation = null;
          
          const handleMouseEnter = () => {
            if (cardEl.hoverAnimation) {
              cardEl.hoverAnimation.kill();
            }
            
            isHovering.current = true;
            cardEl.hoverAnimation = gsap.to(cardEl.querySelector('.project-content'), {
              y: -15,
              duration: 0.4,
              ease: "power2.out",
              overwrite: true
            });
            
            // Subtle scale effect on the whole card
            gsap.to(cardEl, {
              scale: 1.02,
              duration: 0.4,
              ease: "power2.out",
              overwrite: true
            });
          };
          
          const handleMouseLeave = () => {
            isHovering.current = false;
            
            if (cardEl.hoverAnimation) {
              cardEl.hoverAnimation.kill();
            }
            
            cardEl.hoverAnimation = gsap.to(cardEl.querySelector('.project-content'), {
              y: 0,
              duration: 0.4,
              ease: "power2.out",
              overwrite: true
            });
            
            // Reset scale
            gsap.to(cardEl, {
              scale: 1,
              duration: 0.4,
              ease: "power2.out",
              overwrite: true
            });
          };
          
          // Remove existing event listeners
          cardEl.removeEventListener('mouseenter', handleMouseEnter);
          cardEl.removeEventListener('mouseleave', handleMouseLeave);
          
          // Add new event listeners
          cardEl.addEventListener('mouseenter', handleMouseEnter);
          cardEl.addEventListener('mouseleave', handleMouseLeave);
          
          // Cleanup function
          cardEl.cleanup = () => {
            cardEl.removeEventListener('mouseenter', handleMouseEnter);
            cardEl.removeEventListener('mouseleave', handleMouseLeave);
            if (cardEl.hoverAnimation) {
              cardEl.hoverAnimation.kill();
            }
          };
        }
      });
    });

    // Scroll animations
    const scrollAnimation = gsap.fromTo('.project-stagger',
      { 
        opacity: 0, 
        y: 80,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reverse",
          once: true // Animation happens only once
        }
      }
    );

    // Create background particles with cleanup
    const particlesContainer = document.querySelector('.projects-particle-bg');
    if (particlesContainer) {
      particlesContainer.innerHTML = '';
      
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full';
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.backgroundColor = `rgba(16, 185, 129, ${Math.random() * 0.15})`;
        particle.style.opacity = '0.5';
        
        const particleAnimation = gsap.to(particle, {
          x: `random(-100, 100)`,
          y: `random(-50, 50)`,
          duration: `random(4, 6)`,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random() * 2
        });
        
        particle.animation = particleAnimation;
        particlesContainer.appendChild(particle);
      }
    }

    return () => {
      mm.revert();
      scrollAnimation.kill();
      
      // Cleanup all card animations
      cardRefs.current.forEach(card => {
        if (card && card.cleanup) {
          card.cleanup();
        }
      });
      
      // Cleanup particle animations
      if (particlesContainer) {
        Array.from(particlesContainer.children).forEach(child => {
          if (child.animation) {
            child.animation.kill();
          }
        });
      }
    };
  }, [filteredProjects, filter]);

  const ProjectModal = ({ project, onClose }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-gray-900 rounded-3xl border border-gray-800"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <div className="flex gap-4 mb-6">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-medium text-center flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  <Globe className="w-5 h-5" />
                  Live Demo
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gray-800 text-white py-3 rounded-xl font-medium text-center flex items-center justify-center gap-2 hover:bg-gray-700 transition-all"
                >
                  <Github className="w-5 h-5" />
                  View Code
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">Project Details</h3>
              <p className="text-gray-300 mb-6">{project.description}</p>
              
              <div className="mb-6">
                <h4 className="font-bold text-white mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-gray-800 text-emerald-300 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-white mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <Zap className="w-4 h-4 text-emerald-400 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-800/50 rounded-xl">
                  <Users className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{project.stats.users}</div>
                  <div className="text-sm text-gray-400">Users</div>
                </div>
                <div className="text-center p-4 bg-gray-800/50 rounded-xl">
                  <Star className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{project.stats.rating}</div>
                  <div className="text-sm text-gray-400">Rating</div>
                </div>
                <div className="text-center p-4 bg-gray-800/50 rounded-xl">
                  <Shield className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <div className="text-lg font-bold text-white">{project.stats.complexity}</div>
                  <div className="text-sm text-gray-400">Level</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Elements */}
      <div className="projects-particle-bg absolute inset-0 pointer-events-none"></div>
      
      {/* Floating Decorations - Simplified for better performance */}
      <div className="absolute top-20 left-10 hidden md:block">
        <div className="w-24 h-24 rounded-full border border-emerald-500/10 animate-pulse"></div>
      </div>
      
      <div className="absolute bottom-20 right-10 hidden md:block">
        <div className="w-16 h-16 rounded-full border border-emerald-500/10 animate-pulse"></div>
      </div>

      {/* Projects Hero */}
      <section className="relative py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-emerald-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center border border-emerald-500/30">
                <Code className="w-10 h-10 text-emerald-400" />
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">Projects</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
              Showcasing innovative solutions, creative designs, and cutting-edge technologies
            </p>
          </div>

          {/* Filter Buttons - Updated with better performance */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {projectCategories.map((category, idx) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 md:px-5 md:py-2.5 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  filter === category
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {filter === category && <Sparkles className="w-3 h-3 md:w-4 md:h-4" />}
                <span className="text-sm md:text-base">{category}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid - Fixed hover issues */}
      <section ref={projectsRef} className="relative py-12 md:py-20 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                ref={el => cardRefs.current[index] = el}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="project-stagger relative group"
              >
                <div className="relative h-full rounded-2xl md:rounded-3xl overflow-hidden bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 transition-all duration-300 hover:border-emerald-500/50">
                  {/* Project Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Live Badge */}
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-3 left-3"
                    >
                      <span className="px-2 py-1 md:px-3 md:py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full text-xs md:text-sm font-medium flex items-center gap-1 md:gap-2">
                        <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse"></div>
                        Live
                      </span>
                    </motion.div>

                    {/* Quick Action Buttons */}
                    <div className="absolute top-3 right-3 flex gap-1 md:gap-2">
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-900/80 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:bg-gray-800 transition-all"
                        aria-label="Live Demo"
                      >
                        <Eye className="w-4 h-4 md:w-5 md:h-5" />
                      </motion.a>
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-900/80 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:bg-gray-800 transition-all"
                        aria-label="GitHub"
                      >
                        <Github className="w-4 h-4 md:w-5 md:h-5" />
                      </motion.a>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="project-content p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2 line-clamp-1">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm md:text-base mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech Tags - Fixed width issue */}
                    <div className="flex flex-wrap gap-1 md:gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-900 text-emerald-300 rounded-lg text-xs font-medium whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-900/50 text-gray-400 rounded-lg text-xs">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Project Stats - Simplified */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm text-gray-300">{project.stats.users}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm text-gray-300">{project.stats.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm text-gray-300">{project.stats.complexity}</span>
                      </div>
                    </div>

                    {/* View Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedProject(project)}
                      className="w-full py-2.5 md:py-3 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 border border-emerald-500/30 text-emerald-400 text-sm md:text-base font-medium flex items-center justify-center gap-2 hover:border-emerald-400 transition-all"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                    </motion.button>
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-transparent to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          {!showAllProjects && filteredProjects.length >= 3 && (
            <div className="text-center mt-10 md:mt-12">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAllProjects(true)}
                className="px-6 py-3 md:px-8 md:py-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-emerald-400 font-medium flex items-center gap-2 mx-auto hover:border-emerald-400 transition-all"
              >
                <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-sm md:text-base">Load More Projects</span>
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-block p-4 mb-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
              <Zap className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" />
            </div>
            
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
              Ready to bring your ideas to life?
            </h2>
            
            <p className="text-gray-300 mb-8 text-lg">
              Let's collaborate on your next project and create something amazing together.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 md:px-8 md:py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium flex items-center gap-2 hover:shadow-lg transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Start a Project
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;