import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, FileText, Eye, Calendar, MapPin, Mail, Phone, Award, ExternalLink } from 'lucide-react';
import { cvData } from '../data/cvData';

const Resume = () => {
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

  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1AjW_jWOXpFXDjwk5Jub1Bd2CSp1MZfCY/view?usp=sharing', '_blank');
  };

  const handlePreviewResume = () => {
    window.open('https://drive.google.com/file/d/1AjW_jWOXpFXDjwk5Jub1Bd2CSp1MZfCY/view?usp=sharing', '_blank');
  };

  const resumeSections = [
    {
      title: "Training",
      items: [
        {
          title: "Java FundaMental",
          company: "SkillStone",
          period: "June 2025 - July 2025",
          description: "Strong understanding of core java concept including OOP, inheritance, polymorphism, abstraction and interfaces. Developed a project demonstrating real-world applications of JAVA, showcasing problemsolving and algorithmic thinking.",
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
        }
      ]
    },
    {
      title: "Education",
      items: [
        {
          title: "Bachelor of Technology - Computer Science and Engineering",
          company: "Lovely Professional University | Punjab, India",
          period: "August 2023 - Present",
          description: "CGPA: 6.18"
        },
        {
          title: "Intermediate",
          company: "Millia Convent English School | Purnea, Bihar",
          period: "April 2021 - March 2023",
          description: "Percentage: 67.6%"
        },
        {
          title: "Matriculation",
          company: "S.R Public School | Bikram Patna, Bihar",
          period: "April 2020 - March 2021",
          description: "Percentage: 66.6%"
        }
      ]
    }
  ];

  const certifications = [
    {
      title: "Build Generative AI Apps and Solutions with No-Code Tools",
      company: "Infosys Springboard",
      period: "September 2025",
      description: "Hands-on experience in building AI apps and solutions utilizing no-code platforms.",
      link: "https://drive.google.com/file/d/1hornREh4XzVIW5xOIU6N_SVXOJENF_JP/view?usp=sharing",
      image: "/images/gen-ai-no-code.png"
    },
    {
      title: "ChatGPT-4 Prompt Engineering: Generative AI & LLM",
      company: "Infosys Springboard",
      period: "August 2025",
      description: "Comprehensive course on Prompt Engineering, ChatGPT, and Generative AI principles.",
      link: "https://drive.google.com/file/d/1CsEIVtcOHXClYHBgS2bl9KmBmIc8vAhi/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Cloud Computing",
      company: "NPTEL",
      period: "April 2025",
      description: "Comprehensive study of cloud computing concepts.",
      link: "https://drive.google.com/file/d/1HWUCY2Yzl3wtND32hH8nsC6Xxm1KAxl2/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Introduction to Hardware and Operating Systems",
      company: "Coursera",
      period: "September 2024",
      description: "Deep dive into system hardware and OS principles.",
      link: "https://drive.google.com/file/d/1BZD_UWXoO1Lnbk3J6SjRZ6fIPF-nkikc/view?usp=drive_link",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Digital Disruption and Transformation Strategy",
      company: "Simplilearn",
      period: "December 2023",
      description: "Mastered concepts related to digital disruption and executing digital transformation strategies.",
      link: "https://drive.google.com/file/d/1IIdhfiq-vlwGXC9o9bDDjNABV6buaUYd/view?usp=drive_link",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Responsive Web Design",
      company: "FreecodeCamp",
      period: "November 2023",
      description: "Building responsive web applications using modern web technologies.",
      link: "https://drive.google.com/file/d/1G-4t3j9UTwBhneg86RP3VTcpO8Cw6xMS/view?usp=drive_link",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="resume" className="section-padding bg-gray-50 dark:bg-transparent">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Resume & <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <motion.button
              onClick={handleDownloadResume}
              className="btn-primary group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-5 h-5 mr-2 group-hover:translate-y-1 transition-transform" />
              Download Resume
            </motion.button>
            
            <motion.button
              onClick={handlePreviewResume}
              className="btn-secondary group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Preview Resume
            </motion.button>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12"
          >
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center">
                <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Email</span>
                <span className="text-gray-900 dark:text-white">{cvData.personalInfo.email}</span>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Phone</span>
                <span className="text-gray-900 dark:text-white">{cvData.personalInfo.mobile}</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Location</span>
                <span className="text-gray-900 dark:text-white">India</span>
              </div>
              <div className="flex flex-col items-center">
                <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
                <span className="text-gray-900 dark:text-white">Open to opportunities</span>
              </div>
            </div>
          </motion.div>

          {/* Resume Sections */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {resumeSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" />
                  {section.title}
                </h3>
                <div className="space-y-6">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      {item.image && (
                        <div className="mb-4 h-32 relative overflow-hidden rounded-lg">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {item.title}
                      </h4>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                        <span>{item.company}</span>
                        <span className="mx-2">•</span>
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {item.period}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications Section */}
          <motion.div id="certificates" variants={itemVariants} className="mt-16">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center">
                <Award className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
                Certificates
              </h3>
              <p className="text-gray-600 dark:text-gray-400">Click on any certificate to view it</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-[0_0_20px_rgba(186,158,255,0.3)] transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col h-full group overflow-hidden"
                >
                  <div className="h-40 relative overflow-hidden">
                    <img 
                      src={cert.image} 
                      alt={cert.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {cert.title}
                    </h4>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <span className="font-medium text-primary-600 dark:text-primary-400">{cert.company}</span>
                      <span className="mx-2">•</span>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {cert.period}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 mb-6">
                      {cert.description}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center text-primary-600 dark:text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    View Certificate <ExternalLink className="w-4 h-4 ml-1" />
                  </div>
                </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-12 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Core Competencies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                "Java",
                "C/C++",
                "React.js",
                "Node.js",
                "MySQL / MongoDB",
                "HTML / CSS / Tailwind",
                "Git / GitHub",
                "Problem Solving"
              ].map((skill, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg p-3 text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
