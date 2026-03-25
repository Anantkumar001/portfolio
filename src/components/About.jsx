import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Zap, Target, Heart, User, Mail, Phone, MapPin } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const skills = [
    "Problem-Solving",
    "Team Player", 
    "Leadership",
    "Adaptability"
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-transparent">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 mb-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                  Anant Kumar
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Passionate and skilled Developer with expertise in Full Stack Web Development (React, Node.js) 
                  and Java Application Development. I specialize in building robust, interactive applications and 
                  implementing efficient backend solutions.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  With a strong foundation in core Java (OOP, Swing) and modern web frameworks, 
                  I create clean, maintainable code that follows industry best practices. 
                  I'm experienced in competitive programming, algorithms, and real-world project development.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <span className="text-gray-700 dark:text-gray-300">kranant12@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <span className="text-gray-700 dark:text-gray-300">+91-9308596219</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    <span className="text-gray-700 dark:text-gray-300">India</span>
                  </div>
                </div>
              </div>
              
              {/* Profile Photo */}
              <motion.div
                variants={itemVariants}
                className="relative group"
              >
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-500/30 group-hover:border-primary-500/60 transition-colors duration-500">
                  <img 
                    src="/images/profile-photo.png" 
                    alt="Anant Kumar Profile" 
                    className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <p className="text-white font-medium text-lg">Anant Kumar</p>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-600/10 rounded-full blur-2xl -z-10 group-hover:bg-primary-600/20 transition-colors"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-600/10 rounded-full blur-3xl -z-10 group-hover:bg-primary-600/20 transition-colors"></div>
              </motion.div>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            variants={containerVariants}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
              Core Competencies
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center"
                >
                  <div className="text-primary-600 dark:text-primary-400 mb-2">
                    <Heart className="w-6 h-6 mx-auto" />
                  </div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {skill}
                  </h4>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
