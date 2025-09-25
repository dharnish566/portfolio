"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Calendar, MapPin } from 'lucide-react'
import EqrevLight from '../assets/exp/eqrevLight.png';
import EqrevDark from '../assets/exp/eqrevDark.png';
import Crayond from '../assets/exp/crayond.png';
import Thinkuni from '../assets/exp/thinkuni.svg';
import { useThemeStore } from '@/store/theme';

const ExperienceSection = () => {
  const [activeTab, setActiveTab] = useState(0)
  const { theme, toggleTheme } = useThemeStore()

  // Mock image URLs - replace with your actual imported assets
  const experiences = [
  {
    id: 0,
    company: "EQREV",
    position: "Full Stack - Product & Platform Development",
    duration: "Jan 2025 – Present",
    location: "Hybrid",
    website: "https://eqrev.com",
    logo: theme === 'light' ? EqrevDark : EqrevLight, // Replace with actual Eqrev logo
    mode: "Hybrid",
    about:
      "Engineered a SaaS platform providing brands on Zepto, Blinkit, and Instamart with pin code-level insights into stock availability, product visibility, and rankings across 1,000+ stores in India.",
    achievements: [
      "Engineered a SaaS platform for Zepto, Blinkit, and Instamart with pin code-level insights across 1,000+ stores in India.",
      "Adopted by leading D2C brands like Mokobara and Lifelong, delivering a complete frontend experience from landing page to full platform.",
      "Enabled data-driven product and inventory strategies that optimized overall performance."
    ]
  },
  {
    id: 1,
    company: "Crayon’d",
    position: "Fullstack Developer",
    duration: "Sep 2024 – Apr 2025",
    location: "Sathy, Erode",
    website: "https://crayond.com",
    logo: Crayond, // Replace with actual Crayond logo
    mode: "Onsite",
    about:
      "Worked on developing client-facing products with responsive React UIs and scalable Node.js/Express APIs.",
    achievements: [
      "Developed 2+ client-facing products with responsive React UIs and scalable Node.js/Express APIs, achieving 20% faster feature delivery through cross-functional collaboration.",
      "Crafted modular design, optimized API integrations, coding standards, and Git workflows.",
      "Enhanced code maintainability, team efficiency, and deployment speed."
    ]
  },
  {
    id: 2,
    company: "Thinkuni",
    position: "Frontend Engineer",
    duration: "Sept 2025 – Present",
    location: "Remote",
    website: "https://thinkuni.in",
    logo: Thinkuni, // Replace with actual Thinkuni logo
    mode: "Remote",
    about:
      "Contributed to the development of interactive learning modules and frontend systems for educational platforms.",
    achievements: [
      "Developed frontend components and modules focused on interactive learning and data visualization.",
      "Improved user engagement and learning outcomes through innovative UI solutions.",
      "Built Vue.js components for enhanced learning analytics dashboards."
    ]
  }
];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Professional Experience
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Company Navigation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="flex lg:flex-col gap-0 overflow-x-auto lg:overflow-x-visible">
                {experiences.map((exp, index) => (
                  <motion.button
                    key={exp.id}
                    variants={itemVariants}
                    onClick={() => setActiveTab(index)}
                    className={`group relative flex items-center gap-0 p-0 text-left whitespace-nowrap lg:whitespace-normal transition-all duration-300 ${
                      activeTab === index
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {/* Vertical line indicator for desktop */}
                    <div className="hidden lg:block">
                      <div className={`w-[0.1rem] rounded-full h-15 transition-colors duration-300 ${
                        activeTab === index 
                          ? 'bg-primary' 
                          : 'bg-border group-hover:bg-muted-foreground/50'
                      }`} />
                    </div>
                    
                    {/* Company name */}
                    <div className={`px-4 py-3 font-mono text-md cursor-pointer hover:bg-primary/10 rounded-r-lg transition-colors duration-300 ${
                      activeTab === index
                        ? 'text-primary font-semibold'
                        : 'text-muted-foreground group-hover:text-foreground'
                    }`}>
                      {exp.company}
                    </div>

                    {/* Bottom border indicator for mobile */}
                    <div className={`lg:hidden absolute bottom-0 left-0 right-0 h-0.5 transition-colors duration-300 ${
                      activeTab === index ? 'bg-primary' : 'bg-transparent'
                    }`} />
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Experience Content */}
            <div className="lg:col-span-9">
              <motion.div
                key={activeTab}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {/* Job Header */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        Software Engineer at{' '}
                        <motion.a
                          href={experiences[activeTab].website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 transition-colors duration-300 inline-flex items-center gap-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {experiences[activeTab].company}
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                      </h3>
                      
                      <p className="text-lg font-semibold text-primary mt-2">
                        {experiences[activeTab].position}
                      </p>
                    </div>

                    {/* Company Logo */}
                    <div className="hidden sm:block">
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-border bg-card">
                        <img
                          src={experiences[activeTab].logo.src}
                          alt={`${experiences[activeTab].company} logo`}
                          className="w-full h-full object-contain p-2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Duration and Location */}
                  <div className="flex flex-wrap gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="font-mono text-sm">
                        {experiences[activeTab].duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-mono text-sm">
                        {experiences[activeTab].location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="space-y-4">
                  {experiences[activeTab].achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-125 transition-transform duration-300" />
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-base md:text-lg group-hover:text-foreground transition-colors duration-300">
                        {achievement}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection