import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Twitter, Facebook, Heart, Mail, ArrowUp, Sparkles, Zap, Coffee, Code, Rocket, Globe, Waves, Send, Cpu, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);
  const particlesRef = useRef([]);
  const socialIconsRef = useRef([]);

  useEffect(() => {
    // Floating particles animation
    particlesRef.current.forEach((particle, i) => {
      if (particle) {
        gsap.to(particle, {
          y: -20,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.5
        });
      }
    });

    // Social icons hover animation setup
    socialIconsRef.current.forEach((icon, i) => {
      if (icon) {
        icon.addEventListener('mouseenter', () => {
          gsap.to(icon, {
            scale: 1.3,
            rotate: 360,
            duration: 0.6,
            ease: "back.out(1.7)"
          });
        });
        
        icon.addEventListener('mouseleave', () => {
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.4,
            ease: "power2.out"
          });
        });
      }
    });

    // Scroll to top button animation
    const scrollBtn = document.querySelector('.scroll-top-btn');
    if (scrollBtn) {
      gsap.to(scrollBtn, {
        y: 10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Infinite rotation for decorative elements
    gsap.to('.infinite-rotate-footer', {
      rotation: 360,
      duration: 30,
      repeat: -1,
      ease: "none"
    });

    return () => {
      // Cleanup event listeners
      socialIconsRef.current.forEach(icon => {
        if (icon) {
          icon.removeEventListener('mouseenter', () => {});
          icon.removeEventListener('mouseleave', () => {});
        }
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    // Button click animation
    gsap.to('.scroll-top-btn', {
      scale: 0.8,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
  };

  const socialLinks = [
    {
      icon: <Github size={24} />,
      url: 'https://github.com/Md-Sojib-Khan',
      label: 'GitHub',
      color: 'hover:text-gray-300',
      bgColor: 'bg-gray-900'
    },
    {
      icon: <Linkedin size={24} />,
      url: 'https://www.linkedin.com/in/md-sojib-khan/',
      label: 'LinkedIn',
      color: 'hover:text-blue-400',
      bgColor: 'bg-blue-900/20'
    },
    {
      icon: <Twitter size={24} />,
      url: 'https://twitter.com',
      label: 'Twitter',
      color: 'hover:text-sky-400',
      bgColor: 'bg-sky-900/20'
    },
    {
      icon: <Facebook size={24} />,
      url: 'https://www.facebook.com/shojibkhan07/',
      label: 'Facebook',
      color: 'hover:text-blue-600',
      bgColor: 'bg-blue-900/20'
    },
    {
      icon: <Mail size={24} />,
      url: 'mailto:007shojibkhan@gmail.com',
      label: 'Email',
      color: 'hover:text-emerald-400',
      bgColor: 'bg-emerald-900/20'
    }
  ];

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const techStack = ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind', 'TypeScript'];

  return (
    <footer ref={footerRef} className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-emerald-950 pt-20 pb-12">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #10b981 1px, transparent 1px),
                             linear-gradient(to bottom, #10b981 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            ref={el => particlesRef.current[i] = el}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          ></div>
        ))}

        {/* Decorative Elements */}
        <div className="infinite-rotate-footer absolute -top-20 -right-20 w-64 h-64 rounded-full border border-emerald-500/10 hidden md:block"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-gradient-to-r from-emerald-500/5 to-teal-500/5 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl blur-lg opacity-50"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">SK</span>
                </div>
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold text-white">Sojib Khan</h2>
                <p className="text-emerald-300 font-medium">Full Stack Developer</p>
              </div>
            </div>

            <p className="text-gray-400">
              Creating exceptional digital experiences with modern web technologies.
            </p>

            {/* Tech Stack */}
            <div>
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 bg-gray-800/50 text-emerald-300 rounded-lg text-sm font-medium backdrop-blur-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-emerald-400" />
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-emerald-400" />
              Connect With Me
            </h3>
            <div className="space-y-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={social.label}
                  ref={el => socialIconsRef.current[idx] = el}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-3 p-3 rounded-xl ${social.bgColor} backdrop-blur-sm border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-300 group`}
                  aria-label={social.label}
                >
                  <div className={`w-10 h-10 rounded-lg ${social.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <div className={social.color}>
                      {social.icon}
                    </div>
                  </div>
                  <div>
                    <span className="text-white font-medium">{social.label}</span>
                    <div className="text-gray-400 text-sm">Click to connect</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to my newsletter for updates on new projects and tech insights.
            </p>
            
            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-300 backdrop-blur-sm"
                />
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5" />
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mb-12"
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6 md:mb-0"
          >
            <p className="text-gray-400 text-center md:text-left">
              © {currentYear} Sojib Khan. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2 flex items-center justify-center md:justify-start">
              Crafted with{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-1"
              >
                <Heart className="w-4 h-4 text-red-500" />
              </motion.span>{' '}
              using React, Tailwind & Framer Motion
            </p>
          </motion.div>

          {/* Made With Love */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50">
              <Coffee className="w-4 h-4 text-amber-500" />
              <span className="text-sm text-gray-400">Powered by coffee</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50">
              <Code className="w-4 h-4 text-emerald-500" />
              <span className="text-sm text-gray-400">&lt;/&gt; with passion</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="scroll-top-btn fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 z-50 group"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        
        {/* Glow Effect */}
        <div className="absolute inset-0 border-2 border-emerald-400/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </motion.button>

      {/* Wave Animation */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg
          className="relative block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-emerald-900/20"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z;
                      M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z;
                      M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            />
          </path>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;