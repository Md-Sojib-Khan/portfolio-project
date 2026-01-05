import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MessageSquare, MapPin, Send, Check, Clock, Globe, Sparkles, Zap, SendHorizonal, MailOpen, PhoneCall, MessageCircle, Navigation, Share2, Heart, ThumbsUp, Rocket, Target, Shield, Brain } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [formProgress, setFormProgress] = useState(0);
  const contactRef = useRef(null);
  const formRef = useRef(null);
  const particlesRef = useRef([]);
  const floatingElementsRef = useRef([]);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('l-2sT3Z7m0wH_CxfB');
  }, []);

  // GSAP Animations
  useEffect(() => {
    // Floating elements animation
    floatingElementsRef.current.forEach((el, i) => {
      if (el) {
        gsap.to(el, {
          y: 30,
          duration: 3 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.5
        });
      }
    });

    // Rotating elements
    gsap.to('.infinite-rotate', {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none"
    });

    // Form field animations
    const formFields = document.querySelectorAll('.form-field');
    formFields.forEach(field => {
      field.addEventListener('focus', () => {
        gsap.to(field, {
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      });
      
      field.addEventListener('blur', () => {
        gsap.to(field, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });

    // Create particles
    createParticles();

    // Scroll animations
    gsap.fromTo('.contact-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      // Cleanup
      formFields.forEach(field => {
        field.removeEventListener('focus', () => {});
        field.removeEventListener('blur', () => {});
      });
    };
  }, []);

  // Update form progress
  useEffect(() => {
    const filledFields = Object.values(formData).filter(value => value.trim() !== '').length;
    const progress = (filledFields / Object.keys(formData).length) * 100;
    setFormProgress(progress);
  }, [formData]);

  const createParticles = () => {
    const container = document.querySelector('.contact-particles');
    if (!container) return;

    for (let i = 0; i < 40; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full';
      particle.style.width = `${Math.random() * 4 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.backgroundColor = `rgba(16, 185, 129, ${Math.random() * 0.2})`;
      
      gsap.to(particle, {
        x: `random(-100, 100)`,
        y: `random(-100, 100)`,
        duration: `random(4, 8)`,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
      
      container.appendChild(particle);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsTyping(false);

    // Animation for submit button
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });

    try {
      await emailjs.send(
        'service_fektgno',
        'template_1ztn3jn',
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: '007shojibkhan@gmail.com',
        }
      );

      // Success animation
      gsap.fromTo('.success-icon',
        { scale: 0, rotate: -180 },
        { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.7)" }
      );

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormProgress(0);

      // Reset success message after 5 seconds
      setTimeout(() => {
        gsap.to('.success-message', {
          opacity: 0,
          y: -20,
          duration: 0.5,
          onComplete: () => setIsSubmitted(false)
        });
      }, 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      
      // Error animation
      gsap.fromTo('.submit-btn',
        { x: 0 },
        { 
          x: [10, -10, 10, -10, 0],
          duration: 0.5,
          ease: "power2.out"
        }
      );
      
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setIsTyping(true);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    
    // Clear typing indicator after delay
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleFocus = (fieldName) => {
    setActiveField(fieldName);
  };

  const handleBlur = () => {
    setActiveField(null);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email Address',
      details: '007shojibkhan@gmail.com',
      link: 'mailto:007shojibkhan@gmail.com',
      color: 'from-emerald-500 to-teal-600',
      description: 'Send me an email for project inquiries'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone Number',
      details: '+880 1734 470868',
      link: 'tel:+8801734470868',
      color: 'from-blue-500 to-cyan-500',
      description: 'Call or WhatsApp me directly'
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'WhatsApp',
      details: '+880 1734 470868',
      link: 'https://wa.me/8801734470868',
      color: 'from-green-500 to-emerald-600',
      description: 'Instant messaging for quick chats'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      details: 'Rajshahi, Bangladesh',
      link: '#',
      color: 'from-purple-500 to-pink-500',
      description: 'Based in Bangladesh, serving worldwide'
    },
  ];

  const stats = [
    { icon: <Clock />, value: '24h', label: 'Response Time' },
    { icon: <ThumbsUp />, value: '98%', label: 'Satisfaction' },
    { icon: <Rocket />, value: '50+', label: 'Projects Done' },
    { icon: <Shield />, value: '100%', label: 'Privacy' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden" ref={contactRef}>
      {/* Background Elements */}
      <div className="contact-particles absolute inset-0 pointer-events-none"></div>
      
      {/* Floating Elements */}
      <div 
        ref={el => floatingElementsRef.current[0] = el}
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 blur-xl hidden md:block"
      ></div>
      <div 
        ref={el => floatingElementsRef.current[1] = el}
        className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-xl hidden md:block"
      ></div>

      {/* Contact Hero */}
      <section className="relative py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-emerald-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-8"
            >
              <div className="relative">
                <div className="infinite-rotate absolute inset-0 rounded-full border-2 border-dashed border-emerald-500/30"></div>
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center border border-emerald-500/30">
                  <SendHorizonal className="w-12 h-12 text-emerald-400" />
                </div>
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">Connect</span>
            </h1>
            <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto mb-12">
              Have a project in mind? Let's collaborate and create something extraordinary together.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                      <div className="text-emerald-400">{stat.icon}</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="relative py-20 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="contact-reveal"
            >
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Information</span>
                </h2>
                <p className="text-gray-300 text-lg">
                  Reach out through any channel. I'm always excited to discuss new projects and creative ideas.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      x: 10,
                      scale: 1.02,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative block"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-emerald-500/30 transition-all duration-300">
                      <div className="flex items-start">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                          <div className="text-white">{info.icon}</div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-white text-lg mb-2">{info.title}</h3>
                          <p className="text-emerald-300 text-lg font-medium mb-2">{info.details}</p>
                          <p className="text-gray-400 text-sm">{info.description}</p>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Share2 className="w-5 h-5 text-emerald-400" />
                        </div>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="contact-reveal"
            >
              <div className="relative">
                {/* Form Progress */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 text-sm">Form Progress</span>
                    <span className="text-emerald-400 text-sm font-bold">{Math.round(formProgress)}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${formProgress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Form Container */}
                <div className="relative bg-gray-800/40 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl">
                  <div className="flex items-center mb-8">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center mr-4"
                    >
                      <MailOpen className="text-white w-6 h-6" />
                    </motion.div>
                    <div>
                      <h2 className="text-3xl font-bold text-white mb-2">
                        Send a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Message</span>
                      </h2>
                      <div className="h-1 w-24 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {isSubmitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="success-message text-center py-8"
                      >
                        <motion.div
                          className="success-icon w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30"
                          initial={false}
                        >
                          <Check className="text-emerald-400" size={48} />
                        </motion.div>
                        <motion.h3
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="text-2xl font-bold text-white mb-4"
                        >
                          Message Sent Successfully!
                        </motion.h3>
                        <motion.p
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-gray-300 mb-6"
                        >
                          Thank you for reaching out! I'll get back to you within 24 hours.
                        </motion.p>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6, type: "spring" }}
                          className="w-16 h-16 mx-auto"
                        >
                          <div className="w-full h-full rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin"></div>
                        </motion.div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                        ref={formRef}
                      >
                        {/* Name Field */}
                        <div className="relative">
                          <motion.label
                            htmlFor="name"
                            className="block text-gray-300 font-medium mb-2"
                            animate={{ 
                              color: activeField === 'name' ? '#10b981' : '#d1d5db'
                            }}
                          >
                            Your Name
                            {isTyping && activeField === 'name' && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="ml-2 text-emerald-400 text-xs"
                              >
                                typing...
                              </motion.span>
                            )}
                          </motion.label>
                          <div className="relative">
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              onFocus={() => handleFocus('name')}
                              onBlur={handleBlur}
                              required
                              className="form-field w-full px-6 py-4 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-300"
                              placeholder="Enter your full name"
                            />
                            {activeField === 'name' && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center"
                              >
                                <Brain className="w-3 h-3 text-white" />
                              </motion.div>
                            )}
                          </div>
                        </div>

                        {/* Email Field */}
                        <div className="relative">
                          <motion.label
                            htmlFor="email"
                            className="block text-gray-300 font-medium mb-2"
                            animate={{ 
                              color: activeField === 'email' ? '#10b981' : '#d1d5db'
                            }}
                          >
                            Email Address
                            {isTyping && activeField === 'email' && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="ml-2 text-emerald-400 text-xs"
                              >
                                typing...
                              </motion.span>
                            )}
                          </motion.label>
                          <div className="relative">
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              onFocus={() => handleFocus('email')}
                              onBlur={handleBlur}
                              required
                              className="form-field w-full px-6 py-4 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-300"
                              placeholder="your.email@example.com"
                            />
                            {activeField === 'email' && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center"
                              >
                                <Mail className="w-3 h-3 text-white" />
                              </motion.div>
                            )}
                          </div>
                        </div>

                        {/* Subject Field */}
                        <div className="relative">
                          <motion.label
                            htmlFor="subject"
                            className="block text-gray-300 font-medium mb-2"
                            animate={{ 
                              color: activeField === 'subject' ? '#10b981' : '#d1d5db'
                            }}
                          >
                            Subject
                            {isTyping && activeField === 'subject' && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="ml-2 text-emerald-400 text-xs"
                              >
                                typing...
                              </motion.span>
                            )}
                          </motion.label>
                          <div className="relative">
                            <input
                              type="text"
                              id="subject"
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              onFocus={() => handleFocus('subject')}
                              onBlur={handleBlur}
                              required
                              className="form-field w-full px-6 py-4 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-300"
                              placeholder="Project Inquiry or Collaboration"
                            />
                            {activeField === 'subject' && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center"
                              >
                                <Target className="w-3 h-3 text-white" />
                              </motion.div>
                            )}
                          </div>
                        </div>

                        {/* Message Field */}
                        <div className="relative">
                          <motion.label
                            htmlFor="message"
                            className="block text-gray-300 font-medium mb-2"
                            animate={{ 
                              color: activeField === 'message' ? '#10b981' : '#d1d5db'
                            }}
                          >
                            Your Message
                            {isTyping && activeField === 'message' && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="ml-2 text-emerald-400 text-xs"
                              >
                                typing...
                              </motion.span>
                            )}
                          </motion.label>
                          <div className="relative">
                            <textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              onFocus={() => handleFocus('message')}
                              onBlur={handleBlur}
                              required
                              rows="6"
                              className="form-field w-full px-6 py-4 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all duration-300 resize-none"
                              placeholder="Tell me about your project, ideas, or how we can collaborate..."
                            />
                            {activeField === 'message' && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center"
                              >
                                <MessageSquare className="w-3 h-3 text-white" />
                              </motion.div>
                            )}
                          </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="submit-btn w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 relative overflow-hidden group"
                        >
                          {/* Button Background Animation */}
                          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Button Content */}
                          <div className="relative z-10 flex items-center space-x-3">
                            {isSubmitting ? (
                              <>
                                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Sending Message...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                <span>Send Message</span>
                              </>
                            )}
                          </div>

                          {/* Button Glow Effect */}
                          <div className="absolute inset-0 border-2 border-emerald-500/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </motion.button>

                        {/* Form Note */}
                        <p className="text-gray-400 text-sm text-center pt-4">
                          Your information is secure and will never be shared with third parties.
                        </p>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;