"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, ExternalLink, Calendar, MapPin, Award, Building2 } from 'lucide-react'
import Eqrev from '../assets/exp/eqrev.png';
import Crayond from '../assets/exp/crayond.png';
import Thinkuni from '../assets/exp/thinkuni.svg';

const ExperienceSection = () => {
  const [activeTab, setActiveTab] = useState(0)

  const experiences = [
    {
      id: 0,
      img: Eqrev,
      company: "EQREV",
      position: "Full Stack Developer Intern",
      duration: "Jan 2024 - Apr 2024",
      location: "Remote",
      website: "https://eqrev.com",
      description: "Led development of scalable e-commerce platform with real-time features using modern web technologies. Collaborated with cross-functional teams to deliver high-quality solutions for enhanced user experience.",
      technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.io", "Tailwind CSS"],
      certification: "React Advanced Patterns",
      certificationLink: "https://certificates.dev/react-advanced"
    },
    {
      id: 1,
      img: Crayond,
      company: "CRAYON'D",
      position: "Frontend Developer Intern",
      duration: "Aug 2023 - Dec 2023",
      location: "Bangalore, India",
      website: "https://crayond.com",
      description: "Created responsive user interfaces and component libraries for multiple client projects with focus on user experience and modern design principles. Built reusable components and optimized performance.",
      technologies: ["React", "JavaScript", "CSS3", "Bootstrap", "Git", "Figma"],
      certification: "Frontend Development Best Practices",
      certificationLink: "https://certificates.dev/frontend-best-practices"
    },
    {
      id: 2,
      img: Thinkuni,
      company: "THINKUNI",
      position: "Software Developer Intern",
      duration: "May 2023 - Jul 2023",
      location: "Remote",
      website: "https://thinkuni.in",
      description: "Developed educational platform features with focus on interactive learning modules and data visualization. Contributed to improving user engagement and learning outcomes through innovative solutions.",
      technologies: ["Vue.js", "Python", "PostgreSQL", "Docker", "Jest", "AWS"],
      certification: "AWS Cloud Practitioner",
      certificationLink: "https://aws.amazon.com/certification/certified-cloud-practitioner"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="experience" className="py-15 scroll-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Briefcase className="w-4 h-4" />
              Experience
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Professional <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hands-on experience across fintech, digital agency, and edtech domains
            </p>
          </motion.div>

          {/* Modern Tab Navigation */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="flex justify-center">
              <div className="flex bg-card/50 backdrop-blur-sm gap-3 border border-border/50 rounded-2xl p-2">
                {experiences.map((exp, index) => (
                  <motion.button
                    key={exp.id}
                    onClick={() => setActiveTab(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-[7rem] h-[7rem] cursor-pointer rounded-xl font-medium transition-all duration-300 ${activeTab === index
                        ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold 
                      
                        `} >
                        {/* {exp.company.substring(0, 2)} */}
                        <img src={exp.img.src} alt='logo' />
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-sm">{exp.company}</div>
                        {/* <div className={`text-xs ${activeTab === index ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                          {exp.duration.split(' - ')[0]}
                        </div> */}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl overflow-hidden shadow-xl"
          >
            <div className="p-8 lg:p-12">
              {/* Header Section */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20">
                      {/* <span className="text-primary font-bold text-2xl">
                        {experiences[activeTab].company.substring(0, 2)}
                      </span> */}
                      <img src={experiences[activeTab].img.src} alt='img' className='w-full h-full flex items-center justify-center bg-white rounded-2xl p-2 ' />
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                        {experiences[activeTab].company}
                      </h3>
                      <p className="text-primary font-semibold text-lg">
                        {experiences[activeTab].position}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                      <Calendar className="w-4 h-4" />
                      {experiences[activeTab].duration}
                    </span>
                    <span className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                      <MapPin className="w-4 h-4" />
                      {experiences[activeTab].location}
                    </span>
                  </div>
                </div>

                <motion.a
                  href={experiences[activeTab].website}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg w-fit"
                >
                  <Building2 className="w-5 h-5" />
                  Visit Company
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {experiences[activeTab].description}
                </p>
              </div>

              {/* Technologies & Certification */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Technologies */}
                <div>
                  <h5 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Technologies Used
                  </h5>
                  <div className="flex flex-wrap gap-3">
                    {experiences[activeTab].technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-primary/10 text-primary px-4 py-2 rounded-xl text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certification */}
                <div>
                  <h5 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Award className="w-4 h-4 text-accent" />
                    Certification
                  </h5>
                  <motion.a
                    href={experiences[activeTab].certificationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group block bg-accent/10 hover:bg-accent/20 text-accent px-6 py-4 rounded-xl font-medium border border-accent/20 hover:border-accent/40 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span>{experiences[activeTab].certification}</span>
                      <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection