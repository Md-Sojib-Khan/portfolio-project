// pages/About.jsx
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Music, Globe, Coffee } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const skillsRef = useRef(null);
  const educationRef = useRef(null);

  useEffect(() => {
    // Animate skill bars on scroll
    gsap.fromTo(
      '.skill-bar',
      { width: 0 },
      {
        width: '100%',
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top center+=100',
        },
      }
    );

    // Education timeline animation
    gsap.fromTo(
      '.timeline-item',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: educationRef.current,
          start: 'top center+=100',
        },
      }
    );
  }, []);

  const skills = {
    Frontend: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3/Tailwind', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React.js', level: 80 },
      { name: 'Next.js', level: 65 },
    ],
    Backend: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 75 },
      { name: 'MongoDB', level: 78 },
      { name: 'Firebase', level: 85 },
    ],
    Tools: [
      { name: 'Git/GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'Figma', level: 75 },
      { name: 'Postman', level: 80 },
    ],
  };

  const education = [
    {
      degree: 'BSc in Chemistry',
      institution: 'Rajshahi Government City College',
      year: '2022 - 2026',
      description: 'Specialized in Chemistry with supplementary Computer Studies',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Bhawanigonj Government University College',
      year: '2019 - 2021',
      description: 'Science Group with HigerMath 4th Subject',
    }

  ];

  const hobbies = [
    { icon: <Palette size={24} />, name: 'Digital Art' },
    { icon: <Music size={24} />, name: 'Playing Guitar' },
    { icon: <Globe size={24} />, name: 'Traveling' },
    { icon: <Coffee size={24} />, name: 'Coffee Brewing' },
  ];

  return (
    <div className="pt-20">
      {/* About Me Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
              About <span className="text-emerald-600">Me</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 text-center">
              Get to know more about my journey, skills, and passions
            </p>

            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12 shadow-lg mb-12">
              <div className="flex items-center mb-6">
                <Code className="text-emerald-600 mr-3" size={32} />
                <h2 className="text-2xl font-bold text-gray-800">My Journey</h2>
              </div>
              <p className="text-gray-700 mb-4">
                My coding journey began long before I could learn it properly. Despite growing up with almost no IT resources or guidance, my love for technology persisted. The COVID-19 pandemic finally gave me an entry point through WordPress, where I built and customized full projects. Though it felt like a major start, personal reasons forced me to pause.
              </p>
              <p className="text-gray-700 mb-4">
                At the end of 2024, Programming Hero rekindled my lost passion. I began learning from scratch with consistent discipline and a clear purpose.
              </p>
              <p className="text-gray-700 mb-4">
                Now, web development is my medium for bringing ideas to life. I enjoy every step—whether crafting elegant frontends with React and Tailwind CSS or building robust backends with Node.js and MongoDB.
              </p>
              <p className="text-gray-700">
                Outside coding, I believe in a healthy work-life balance. I stay curious, actively learning about the latest technologies and trends in web development.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
            My <span className="text-emerald-600">Skills</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200">
                  {category}
                </h3>
                <div className="space-y-5">
                  {skillList.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                        <span className="text-emerald-600 font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="skill-bar h-full bg-gradient-to-r from-emerald-400 to-teal-500"
                          style={{ width: '0%' }}
                          data-width={`${skill.level}%`}
                        ></div>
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
      <section ref={educationRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
            Educational <span className="text-emerald-600">Background</span>
          </h2>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-emerald-400 to-teal-500 md:block hidden"></div>

              {education.map((edu, index) => (
                <div
                  key={index}
                  className={`timeline-item mb-12 md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 shadow-lg"
                    >
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-white font-bold">
                            {edu.degree.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">
                            {edu.degree}
                          </h3>
                          <p className="text-emerald-600 font-medium">{edu.institution}</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-gray-600">{edu.description}</p>
                    </motion.div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-emerald-500 rounded-full z-10 md:block hidden"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
            Hobbies & <span className="text-emerald-600">Interests</span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {hobbies.map((hobby, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center text-emerald-600">
                    {hobby.icon}
                  </div>
                  <h3 className="font-bold text-gray-800">{hobby.name}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;