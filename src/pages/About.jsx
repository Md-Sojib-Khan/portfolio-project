import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Music, Globe, Coffee, Brain, Database, Server, Smartphone, Layers, Zap, Rocket, GraduationCap, BookOpen, Award, Target, Sparkles, Cpu, Terminal, Cloud, GitBranch } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const aboutRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [counterValues, setCounterValues] = useState({
    projects: 0,
    experience: 0,
    clients: 0,
    hours: 0
  });

  // Animated counters
  useEffect(() => {
    const counters = {
      projects: 10,
      experience: 1,
      hours: 1000
    };

    Object.keys(counters).forEach(key => {
      let start = 0;
      const end = counters[key];
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCounterValues(prev => ({
          ...prev,
          [key]: Math.floor(start)
        }));
      }, 16);
    });

    return () => {
      // Cleanup
    };
  }, []);

  useEffect(() => {
    // Enhanced GSAP animations
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Floating elements animation
      gsap.to(".floating-element", {
        y: 20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });

      // Rotating elements
      gsap.to(".rotating-element", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    });

    // Skill bars animation with ScrollTrigger
    const skillBars = gsap.utils.toArray('.skill-bar');
    skillBars.forEach(bar => {
      const width = bar.dataset.width || '100%';
      gsap.fromTo(bar,
        { width: 0 },
        {
          width: width,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bar.parentElement,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
            markers: false
          }
        }
      );
    });

    // Timeline items animation
    gsap.fromTo('.timeline-item',
      { opacity: 0, y: 100, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.3,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: educationRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Background particles
    createBackgroundParticles();

    // Text reveal animation
    gsap.fromTo('.reveal-text',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const createBackgroundParticles = () => {
    const container = document.querySelector('.particles-bg');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full';
      particle.style.width = `${Math.random() * 4 + 1}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.backgroundColor = `rgba(16, 185, 129, ${Math.random() * 0.3})`;

      gsap.to(particle, {
        x: `random(-100, 100)`,
        y: `random(-100, 100)`,
        duration: `random(3, 6)`,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });

      container.appendChild(particle);
    }
  };

  const skills = {
    Frontend: [
      { name: 'React.js', level: 90, icon: <Zap size={16} />, color: 'from-blue-400 to-cyan-400' },
      { name: 'Next.js', level: 85, icon: <Layers size={16} />, color: 'from-gray-700 to-gray-900' },
      { name: 'TypeScript', level: 80, icon: <Terminal size={16} />, color: 'from-blue-500 to-blue-700' },
      { name: 'Tailwind CSS', level: 95, icon: <Sparkles size={16} />, color: 'from-teal-400 to-emerald-400' },
      { name: 'Redux', level: 75, icon: <Cpu size={16} />, color: 'from-purple-500 to-pink-500' },
    ],
    Backend: [
      { name: 'Node.js', level: 88, icon: <Server size={16} />, color: 'from-green-500 to-lime-400' },
      { name: 'Express.js', level: 85, icon: <Code size={16} />, color: 'from-gray-400 to-gray-600' },
      { name: 'MongoDB', level: 82, icon: <Database size={16} />, color: 'from-green-600 to-emerald-600' },
      { name: 'Firebase', level: 78, icon: <Cloud size={16} />, color: 'from-yellow-500 to-orange-500' },
      { name: 'REST API', level: 90, icon: <GitBranch size={16} />, color: 'from-indigo-500 to-purple-500' },
    ],
    Tools: [
      { name: 'Vercel', level: 70, icon: <Rocket size={16} />, color: 'from-blue-500 to-teal-500' },
      { name: 'Netlify', level: 65, icon: <Rocket size={16} />, color: 'from-gray-800 to-gray-900' },
      { name: 'Postman', level: 65, icon: <Rocket size={16} />, color: 'from-gray-800 to-gray-900' },
    ]
  };

  const education = [
    {
      degree: 'BSc in Chemistry',
      institution: 'Rajshahi Government City College',
      year: '2022 - 2026',
      description: 'Specialized in Chemistry with supplementary Computer Studies',
      icon: <GraduationCap size={24} />,
      color: 'from-emerald-500 to-teal-600'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Bhawanigonj Government University College',
      year: '2019 - 2021',
      description: 'Science Group with Higher Math 4th Subject',
      icon: <BookOpen size={24} />,
      color: 'from-blue-500 to-cyan-500'
    }
  ];

  const hobbies = [
    { icon: <Palette size={24} />, name: 'Digital Art', description: 'UI/UX Design & Illustration' },
    { icon: <Music size={24} />, name: 'Playing Guitar', description: 'Acoustic & Electric' },
    { icon: <Globe size={24} />, name: 'Traveling', description: 'Exploring new cultures' },
    { icon: <Coffee size={24} />, name: 'Coffee Brewing', description: 'Specialty coffee enthusiast' },
    { icon: <Brain size={24} />, name: 'Problem Solving', description: 'LeetCode & CodeWars' },
    { icon: <Target size={24} />, name: 'Photography', description: 'Landscape & Urban' },
  ];

  const stats = [
    { icon: <Code />, value: counterValues.projects, label: 'Projects Completed', suffix: '+' },
    { icon: <Award />, value: counterValues.experience, label: 'Years Experience', suffix: '+' },
    { icon: <Rocket />, value: counterValues.hours, label: 'Coding Hours', suffix: '+' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="particles-bg absolute inset-0 pointer-events-none"></div>
      
      {/* Floating Elements */}
      <div className="floating-element absolute top-20 left-10 w-24 h-24 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 blur-xl"></div>
      <div className="floating-element absolute bottom-20 right-10 w-32 h-32 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-xl"></div>

      {/* About Me Section */}
      <section ref={aboutRef} className="relative py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-emerald-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-16">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-6"
              >
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-emerald-500/50 flex items-center justify-center">
                  <Code className="text-emerald-400 w-10 h-10" />
                </div>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">Me</span>
              </h1>
              <p className="text-gray-300 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
                My journey from curiosity to creation in the digital world
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                      <div className="text-emerald-400">{stat.icon}</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {stat.value}
                      <span className="text-emerald-400">{stat.suffix}</span>
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Journey Story */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10 rounded-3xl blur-xl"></div>
              <div className="relative bg-gray-800/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gray-700/50 shadow-2xl">
                <div className="flex items-center mb-8">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center mr-4"
                  >
                    <Code className="text-white w-7 h-7" />
                  </motion.div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">My Journey</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <p className="text-gray-300 text-lg leading-relaxed reveal-text">
                    My coding journey began long before I could learn it properly. Despite growing up with almost no IT resources or guidance, my love for technology persisted. The COVID-19 pandemic finally gave me an entry point through WordPress, where I built and customized full projects.
                  </p>
                  
                  <p className="text-gray-300 text-lg leading-relaxed reveal-text">
                    At the end of 2024, Programming Hero rekindled my lost passion. I began learning from scratch with consistent discipline and a clear purpose. Every line of code became a step toward mastering this craft.
                  </p>
                  
                  <p className="text-gray-300 text-lg leading-relaxed reveal-text">
                    Now, web development is my medium for bringing ideas to life. I enjoy every step—whether crafting elegant frontends with React and Tailwind CSS or building robust backends with Node.js and MongoDB. The satisfaction of solving complex problems and creating something from nothing is what drives me.
                  </p>
                  
                  <p className="text-gray-300 text-lg leading-relaxed reveal-text">
                    Outside coding, I believe in continuous learning and growth. I stay curious about emerging technologies and trends, always looking for ways to improve and innovate. Balance is key—whether it's through music, art, or simply enjoying a good cup of coffee.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="relative py-32 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Expertise</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Technologies and tools I work with daily
            </p>
          </div>

          {/* Skill Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['All', ...Object.keys(skills)].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className={`bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 transition-all duration-300 ${
                  activeCategory !== 'All' && activeCategory !== category ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center mr-4">
                    {category === 'Frontend' ? <Layers className="text-emerald-400" /> :
                     category === 'Backend' ? <Server className="text-teal-400" /> :
                     <Smartphone className="text-cyan-400" />}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category}</h3>
                </div>
                
                <div className="space-y-6">
                  {skillList.map((skill) => (
                    <div
                      key={skill.name}
                      className="space-y-3"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${skill.color} flex items-center justify-center`}>
                            <div className="text-white">{skill.icon}</div>
                          </div>
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                        </div>
                        <motion.span
                          animate={{ scale: hoveredSkill === skill.name ? 1.2 : 1 }}
                          className="text-emerald-400 font-bold text-lg"
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className={`skill-bar h-full rounded-full bg-gradient-to-r ${skill.color}`}
                          data-width={`${skill.level}%`}
                          animate={{ scaleX: hoveredSkill === skill.name ? 1.05 : 1 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section ref={educationRef} className="relative py-32 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Timeline</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              My academic journey and learning path
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Animated Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 md:block hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 rounded-full"></div>
              <motion.div
                className="absolute top-0 left-0 w-full h-0 bg-emerald-400 rounded-full"
                animate={{ height: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>

            {education.map((edu, index) => (
              <div
                key={index}
                className={`timeline-item mb-16 md:flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 shadow-xl"
                  >
                    <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                      {edu.icon}
                    </div>
                    
                    <div className="ml-12">
                      <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className="text-emerald-400 font-medium mb-4">{edu.institution}</p>
                      
                      <div className="mb-4">
                        <span className="inline-block bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-medium border border-emerald-500/30">
                          {edu.year}
                        </span>
                      </div>
                      
                      <p className="text-gray-400">{edu.description}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-900 border-4 border-emerald-500 rounded-full z-10 md:block hidden">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-emerald-500/30"
                  />
                </div>

                {/* Year Marker */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 mt-2 md:block hidden ${
                  index % 2 === 0 ? 'md:left-[calc(50%+20px)]' : 'md:left-[calc(50%-120px)]'
                }`}>
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="text-emerald-400 font-bold"
                  >
                    {edu.year.split(' ')[0]}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="relative py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-emerald-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Beyond <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Code</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              What I enjoy when I'm not writing code
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {hobbies.map((hobby, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotateY: 10, zIndex: 10 }}
                  className="group relative"
                >
                  <div className="relative h-64 rounded-2xl overflow-hidden bg-gray-800/50 backdrop-blur-sm border border-gray-700/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10"></div>
                    
                    <div className="relative h-full p-6 flex flex-col items-center justify-center">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-20 h-20 mb-6"
                      >
                        <div className="w-full h-full rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                          <div className="text-emerald-400">{hobby.icon}</div>
                        </div>
                      </motion.div>
                      
                      <h3 className="text-xl font-bold text-white mb-2 text-center">
                        {hobby.name}
                      </h3>
                      
                      <p className="text-gray-400 text-sm text-center">
                        {hobby.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .skill-bar {
          transform-origin: left;
        }

        .reveal-text {
          opacity: 0;
          transform: translateY(20px);
        }
      `}</style>
    </div>
  );
};

export default About;