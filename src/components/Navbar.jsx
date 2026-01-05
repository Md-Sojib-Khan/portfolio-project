import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Home, User, Briefcase, Mail, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHoveringLogo, setIsHoveringLogo] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const particlesRef = useRef([]);

  // Scroll effect with GSAP
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection for single page
      if (location.pathname === '/') {
        const sections = ['home', 'about', 'projects', 'contact'];
        const currentSection = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });
        if (currentSection) setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Logo hover animation
  useEffect(() => {
    if (isHoveringLogo && logoRef.current) {
      const tl = gsap.timeline();
      tl.to(logoRef.current.querySelector('.logo-inner'), {
        rotation: 360,
        duration: 1.5,
        ease: "power2.out"
      });

      // Create particles
      particlesRef.current.forEach((particle, i) => {
        gsap.to(particle, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: i * 0.05,
          ease: "power2.out"
        });
      });
    } else {
      particlesRef.current.forEach(particle => {
        gsap.to(particle, {
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0,
          duration: 0.3,
          ease: "power2.in"
        });
      });
    }
  }, [isHoveringLogo]);

  // Handle section navigation with smooth animations
  const scrollToSection = (sectionId) => {
    setIsOpen(false);

    if (location.pathname !== '/') {
      // If not on homepage, navigate to homepage first
      navigate('/');
      // Wait for navigation, then scroll to section
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Update active section
          setActiveSection(sectionId);
        }
      }, 100);
    } else {
      // If already on homepage, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update active section
        setActiveSection(sectionId);
      }
    }

    // Navigation item animation
    const navItems = document.querySelectorAll(`[data-section="${sectionId}"]`);
    navItems.forEach(item => {
      gsap.fromTo(item,
        { scale: 0.8 },
        {
          scale: 1.1,
          duration: 0.3,
          yoyo: true,
          repeat: 1
        }
      );
    });
  };

  // Handle logo click - go to top of homepage
  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
    }
    setIsOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'about', label: 'About', icon: <User size={18} /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase size={18} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={18} /> },
  ];

  // Animation variants
  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  };

  const navItemVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  // Create particles for logo
  const particles = Array.from({ length: 8 }, (_, i) => (
    <div
      key={i}
      ref={el => particlesRef.current[i] = el}
      className="absolute w-1 h-1 bg-emerald-400/50 rounded-full opacity-0"
      style={{
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)'
      }}
    />
  ));

  return (
    <motion.nav
      ref={navbarRef}
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-emerald-500/10 py-2'
          : 'bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm py-4'
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Enhanced Logo with Particles */}
          <motion.button
            ref={logoRef}
            onClick={handleLogoClick}
            onMouseEnter={() => setIsHoveringLogo(true)}
            onMouseLeave={() => setIsHoveringLogo(false)}
            className="relative flex items-center space-x-3 cursor-pointer group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Logo Container with Gradient Animation */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center overflow-hidden">
                <div className="logo-inner">
                  <span className="text-white font-bold text-xl">SK</span>
                </div>
                <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-300" />
              </div>
              {particles}
            </div>

            {/* Name with Typing Animation Effect */}
            <div className="overflow-hidden">
              <motion.span
                className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Sojib Khan
              </motion.span>
              <motion.div
                className="h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.4, duration: 0.8 }}
              />
            </div>
          </motion.button>

          {/* Desktop Navigation with Enhanced Effects */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                data-section={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 rounded-lg transition-all duration-300 ${activeSection === item.id && location.pathname === '/'
                    ? 'text-emerald-600'
                    : 'text-gray-600 hover:text-emerald-500'
                  }`}
                variants={navItemVariants}
                whileHover="hover"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                {activeSection === item.id && location.pathname === '/' && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2 }}
                  />
                )}
                <div className="relative flex items-center space-x-2">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                  {activeSection === item.id && location.pathname === '/' && (
                    <motion.div
                      className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </div>
              </motion.button>
            ))}

            {/* Enhanced Download CV Button */}
            <motion.a
              href="https://drive.google.com/uc?export=download&id=1DMd8ZxkjKQYgaJeo8TLXqQzKig-8s_Rv"
              download="Sojib_Khan_Resume.pdf"
              className="relative ml-4 px-6 py-2.5 rounded-lg font-medium overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600" />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center space-x-2 text-white">
                <Download className="w-5 h-5" />
                <span>Download CV</span>
              </div>
              <motion.div
                className="absolute inset-0 border-2 border-emerald-500/50 rounded-lg"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.a>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <motion.button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="w-7 h-7 text-gray-700" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="w-7 h-7 text-gray-700" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 border-2 border-emerald-500/20 rounded-lg" />
          </motion.button>
        </div>

        {/* Enhanced Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden overflow-hidden"
            >
              <div className="mt-4 pb-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeSection === item.id && location.pathname === '/'
                        ? 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-600'
                        : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                    {activeSection === item.id && location.pathname === '/' && (
                      <motion.div
                        className="w-2 h-2 bg-emerald-500 rounded-full ml-auto"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}
                  </motion.button>
                ))}

                <motion.a
                  href="https://drive.google.com/uc?export=download&id=10MxpBU_QI4XBP4TigGaWoT19PkRjLGZ0"
                  download="Sojib_Khan_Resume.pdf"
                  className="block w-full mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium text-center shadow-lg shadow-emerald-500/25"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download CV</span>
                  </div>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Border Animation */}
      <motion.div
        className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.nav>
  );
};

export default Navbar;