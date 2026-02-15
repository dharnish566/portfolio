"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, ExternalLink, Calendar, Award } from 'lucide-react'

// Import your education logos
import Bit from '../assets/educations/bit.png'
import Malar from '../assets/educations/malar.png'

interface EducationItem {
  id: number
  degree: string
  field: string
  institution?: string
  period: string
  grade: string
  logo: string
  img: string // Replace with actual imported image
  websiteUrl: string
  description?: string
  achievements?: string[]
}

const EducationSection: React.FC = () => {
  const education: EducationItem[] = [
    {
      id: 1,
      degree: "Bannari Amman Institute of Technology",
      field: "Computer Science and Engineering",
      institution: "Anna University",
      period: "2023 - 2027",
      grade: "8.2 CGPA",
      logo: "BIT",
      img: Bit, // Replace with: Bit.src or Bit
      websiteUrl: "https://bitsathy.ac.in/",
      description: "Pursuing Bachelor's degree in Computer Science and Engineering with focus on modern software development technologies.",
      achievements: ["Dean's List", "Technical Society Member", "Hackathon Participant"]
    },
    {
      id: 2,
      degree: "Malar Matriculation Higher Secondary School",
      field: "Higher Secondary Education",
      period: "2021 - 2023",
      grade: "92.38%",
      logo: "MMHSS",
      img: Malar, // Replace with: Malar.src or Malar
      websiteUrl: "https://www.malarmhsschool.com/",
      description: "Completed Higher Secondary Education with Computer Science specialization and excellent academic performance.",
      achievements: ["Top 5% of class", "Computer Science Excellence", "Academic Merit Award"]
    },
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

  const cardHoverVariants = {
    hover: {
      y: -4,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="education" className="max-md:py-10 md:py-20 scroll-section bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <GraduationCap className="w-4 h-4" />
              Education
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Academic <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Background</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My educational journey in Computer Science and Engineering
            </p>
          </motion.div>

          {/* Education Cards */}
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                whileHover="hover"
                className="group cursor-pointer relative"
              >
                <motion.div
                  variants={cardHoverVariants}
                  className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {/* Main Content */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Left: Logo and Institution Link */}
                      <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="relative">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-xl shadow-md flex items-center justify-center flex-shrink-0 border border-border/20">
                            <img 
                              src={edu.img.src} 
                              alt={`${edu.degree} logo`}
                              className="w-full h-full object-contain p-2 rounded-xl"
                            />
                          </div>
                        </div>
                        
                        {/* Website Link */}
                        <motion.a
                          href={edu.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                        >
                          Visit Website
                          <ExternalLink className="w-3 h-3" />
                        </motion.a>
                      </div>

                      {/* Right: Education Details */}
                      <div className="flex-1 space-y-4">
                        {/* Institution Name & Field */}
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {edu.degree}
                          </h3>
                          <p className="text-primary font-semibold text-lg">
                            {edu.field}
                          </p>
                        </div>


                        {/* Period & Grade Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span className="font-medium">{edu.period}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-accent" />
                            <div className="bg-accent/10 text-accent px-4 py-2 rounded-lg font-semibold border border-accent/20">
                              {edu.grade}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl ring-2 ring-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </motion.div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default EducationSection