// pages/Home.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Github, Linkedin, Facebook, ArrowRight, Sparkles, Code, Cpu, Zap, Cloud, Database, Server, Globe, Terminal, Cpu as CpuIcon } from 'lucide-react';
import { FaXTwitter } from "react-icons/fa6";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const imageRef = useRef(null);
  const floatingElementsRef = useRef([]);
  const techIconsRef = useRef([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [textIndex, setTextIndex] = useState(0);
  const techWords = ["Web Developer", "Frontend Expert", "Backend Developer", "MERN Stack", "React Developer", "Full Stack"];

  // Animated typing effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % techWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) * 0.01,
        y: (e.clientY - window.innerHeight / 2) * 0.01,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Enhanced GSAP animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 80, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2 }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.8'
    )
    .fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.7, rotation: -10 },
      { opacity: 1, scale: 1, rotation: 0, duration: 1.2 },
      '-=0.6'
    );

    // Floating elements animation (infinite loop)
    floatingElementsRef.current.forEach((el, i) => {
      if (el) {
        gsap.to(el, {
          y: 20,
          duration: 2 + Math.random() * 1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      }
    });

    // Tech icons rotation (infinite loop)
    techIconsRef.current.forEach((el, i) => {
      if (el) {
        gsap.to(el, {
          rotation: 360,
          duration: 20 + i * 5,
          repeat: -1,
          ease: "none",
        });
      }
    });

    // Parallax effect
    gsap.to(heroRef.current, {
      backgroundPosition: '50% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Text glow effect
    gsap.to(".glow-text", {
      backgroundPosition: "200% center",
      duration: 3,
      ease: "linear",
      repeat: -1,
    });

    // Particle system
    createParticles();

    return () => {
      tl.kill();
    };
  }, []);

  const createParticles = () => {
    const container = document.querySelector('.particles-container');
    if (!container) return;

    // Clear existing particles
    container.innerHTML = '';

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-gradient-to-r from-emerald-400/30 to-teal-500/30';
      particle.style.width = `${Math.random() * 10 + 5}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;

      // Animation
      gsap.to(particle, {
        x: () => Math.random() * 100 - 50,
        y: () => Math.random() * 100 - 50,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2,
      });

      container.appendChild(particle);
    }
  };

  const socialLinks = [
    { icon: <Github size={24} />, url: 'https://github.com/Md-Sojib-Khan', label: 'GitHub' },
    { icon: <Linkedin size={24} />, url: 'https://www.linkedin.com/in/md-sojib-khan/', label: 'LinkedIn' },
    { icon: <FaXTwitter size={24} />, url: 'https://twitter.com', label: 'Twitter' },
    { icon: <Facebook size={24} />, url: 'https://www.facebook.com/shojibkhan07/', label: 'Facebook' },
  ];

  const techStack = [
    { icon: <Code />, name: "React", color: "from-blue-400 to-cyan-400" },
    { icon: <Terminal />, name: "Node.js", color: "from-green-400 to-emerald-400" },
    { icon: <Database />, name: "MongoDB", color: "from-green-500 to-lime-400" },
    { icon: <Globe />, name: "Next.js", color: "from-gray-700 to-gray-900" },
    { icon: <Server />, name: "Express", color: "from-gray-400 to-gray-600" },
    { icon: <CpuIcon />, name: "TypeScript", color: "from-blue-500 to-blue-700" },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-gray-900 to-teal-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.15)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.1)_0%,transparent_50%)]"></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #10b981 1px, transparent 1px),
                             linear-gradient(to bottom, #10b981 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Particles Container */}
        <div className="particles-container absolute inset-0 pointer-events-none"></div>

        {/* Floating Tech Icons */}
        {techStack.map((tech, i) => (
          <div
            key={i}
            ref={el => techIconsRef.current[i] = el}
            className={`absolute hidden lg:block w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.color} opacity-10 backdrop-blur-sm border border-white/10 flex items-center justify-center`}
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${20 + (i * 10)}%`,
            }}
          >
            {tech.icon}
          </div>
        ))}

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96">
          <div
            ref={el => floatingElementsRef.current[0] = el}
            className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-2xl"
          ></div>
        </div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96">
          <div
            ref={el => floatingElementsRef.current[1] = el}
            className="absolute w-32 h-32 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 blur-2xl"
          ></div>
        </div>

        {/* Animated Orbs */}
        <div className="absolute top-20 right-20 w-4 h-4">
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full bg-emerald-400 rounded-full"
          />
        </div>

        <div className="absolute bottom-20 left-20 w-3 h-3">
          <motion.div
            animate={{
              scale: [1, 2, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full bg-teal-400 rounded-full"
          />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Animated Badge */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -left-6 w-32 h-32 opacity-10"
              >
                <div className="w-full h-full border-2 border-dashed border-emerald-500 rounded-full"></div>
              </motion.div>

              <div className="relative">
                <div className="flex items-center mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 mr-4"
                  >
                    <Sparkles className="w-full h-full text-emerald-400" />
                  </motion.div>
                  <div className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full border border-emerald-500/30">
                    <span className="text-emerald-300 text-sm font-medium">Available for Work</span>
                  </div>
                </div>

                <h1
                  ref={titleRef}
                  className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight"
                >
                  Hi, I'm{' '}
                  <span className="glow-text text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-[length:200%_auto]">
                    Sojib
                  </span>
                </h1>

                <div className="h-16 mb-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={textIndex}
                      ref={subtitleRef}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -50, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-3xl md:text-4xl text-gray-300"
                    >
                      {techWords[textIndex]}
                    </motion.h2>
                  </AnimatePresence>
                </div>

                <p className="text-gray-400 mb-10 text-lg leading-relaxed max-w-2xl">
                  I craft <span className="text-emerald-300 font-semibold">digital experiences</span> that blend innovation with functionality. 
                  Specializing in modern web technologies to build scalable, performant, and user-centric applications.
                </p>

                <div className="flex flex-wrap gap-6 mb-10">
                  <motion.a
                    href="https://drive.google.com/uc?export=download&id=1DMd8ZxkjKQYgaJeo8TLXqQzKig-8s_Rv"
                    download="Sojib_Khan_Resume.pdf"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-10 py-4 rounded-xl font-medium overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 group-hover:from-emerald-600 group-hover:to-teal-700 transition-all duration-300"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center space-x-3 text-white">
                      <Download className="w-6 h-6" />
                      <span className="text-lg">Download Resume</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </motion.a>

                  <Link to="/projects">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group px-10 py-4 rounded-xl font-medium border-2 border-emerald-500/50 hover:border-emerald-400 transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative flex items-center space-x-3">
                        <span className="text-emerald-300 text-lg">View Projects</span>
                        <ArrowRight className="w-5 h-5 text-emerald-300 transform group-hover:translate-x-2 transition-transform duration-300" />
                      </div>
                    </motion.div>
                  </Link>
                </div>

                {/* Social Links with Animation */}
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                  <div className="relative flex space-x-6">
                    {socialLinks.map((link, index) => (
                      <motion.a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ 
                          scale: 1.2,
                          y: -5,
                          rotate: [0, -10, 10, -10, 0]
                        }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="relative w-14 h-14 rounded-full bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-white border border-gray-700 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 group"
                        aria-label={link.label}
                      >
                        {link.icon}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-xs text-emerald-300 whitespace-nowrap">{link.label}</span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Profile Image Section */}
            <motion.div
              ref={imageRef}
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-96 h-96 md:w-[480px] md:h-[480px] mx-auto">
                {/* Outer Glow Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-500/30"
                ></motion.div>

                {/* Middle Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 rounded-full border border-emerald-400/20"
                ></motion.div>

                {/* Image Container */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gray-800 bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl shadow-black/50">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-teal-500/10"></div>
                  <img
                    src="https://i.ibb.co.com/M5DcSjxK/Sojib-Student-removebg-preview.png"
                    alt="Sojib Khan"
                    className="w-full h-full object-cover relative z-10 transform transition-transform duration-500 hover:scale-105"
                  />
                  
                  {/* Floating Elements Around Image */}
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -20, 0],
                        x: [0, 10, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: "easeInOut"
                      }}
                      className={`absolute w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold ${
                        i === 0 ? '-top-2 left-1/2 -translate-x-1/2' :
                        i === 1 ? 'top-1/2 -right-2 -translate-y-1/2' :
                        i === 2 ? '-bottom-2 left-1/2 -translate-x-1/2' :
                        'top-1/2 -left-2 -translate-y-1/2'
                      }`}
                    >
                      {['⚡', '🚀', '💻', '🎯'][i]}
                    </motion.div>
                  ))}
                </div>

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow-lg"
                >
                  <span className="text-white font-bold">1+ Years Exp</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 border border-emerald-500/30 rounded-lg shadow-lg"
                >
                  <span className="text-emerald-300 font-bold">10+ Projects</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Code Rain Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-emerald-400/10 font-mono text-sm"
              style={{
                left: `${(i * 5)}%`,
                top: '-20px',
              }}
              animate={{ y: '100vh' }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
            >
              {`${i % 2 === 0 ? 'const' : 'function'} ${['app', 'code', 'dev', 'tech', 'web'][i % 5]} = () => {...}`}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .glow-text {
          text-shadow: 0 0 40px rgba(16, 185, 129, 0.5),
                       0 0 80px rgba(16, 185, 129, 0.3),
                       0 0 120px rgba(16, 185, 129, 0.1);
        }

        @keyframes tilt {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(0.5deg); }
          75% { transform: rotate(-0.5deg); }
        }

        .animate-tilt {
          animation: tilt 10s infinite linear;
        }

        .border-glow {
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.3),
                     inset 0 0 20px rgba(16, 185, 129, 0.1);
        }
      `}</style>
    </div>
  );
};

export default Home;