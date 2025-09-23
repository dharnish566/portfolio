"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import Bit from '../assets/educations/bit.png';
import Malar from '../assets/educations/malar.png';

const EducationSection = () => {
  const education = [
    {
      id: 1,
      degree: "Bannari Amman Institute of Technology",
      field: "Computer Science and Engineering",
      // institution: "Anna University",
      period: "2023 - 2027",
      grade: "8.2 CGPA",
      logo: "AU",
      img: Bit,
    },
    {
      id: 2,
      degree: "Malar Matriculation Higher Secondary School",
      field: "Higher Secondary",
      period: "2021 - 2023",
      grade: "92.38%",
      logo: "HSC",
      img: Malar,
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

  return (
    <section id="education" className="py-15 scroll-section ">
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
          </motion.div>

          {/* Education Cards */}
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Logo */}
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    {/* <span className="text-primary font-bold text-lg">
                      {edu.logo}
                    </span> */}
                    <img src={edu.img.src} alt='name' className='h-full w-full object-fit rounded-xl flex items-center justify-center' />
                  </div>

                  {/* Education Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-primary font-semibold mb-2">
                      {edu.field}
                    </p>
                    <p className="text-muted-foreground">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Period & Grade */}
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-1">
                      {edu.period}
                    </div>
                    <div className="bg-accent/10 text-accent px-3 py-1.5 rounded-lg font-semibold">
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default EducationSection