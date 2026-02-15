"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { User, MapPin, Mail } from 'lucide-react'
import Me from '@/assets/me.jpeg';

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="about" className="py-15 scroll-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <User className="w-4 h-4" />
              About Me
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Meet <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Thayanithi</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Side - Image */}
            <motion.div
              variants={imageVariants}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 12,
              }}
              className="relative mx-auto lg:mx-0"
            >

              <div className="relative w-80 h-80 lg:w-96 lg:h-96 mx-auto">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-6"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-3xl -rotate-6"></div>

                {/* Main image container */}
                <div className="relative w-full h-full bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl overflow-hidden shadow-2xl">
                  {/* Placeholder for your image */}
                  <div className="w-full h-full bg-gradient-to-br from-muted/20 to-muted/40 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full cursor-pointer"
                    >
                      <img src="/MeBlackSuit.png" alt="me" />
                    </motion.div>

                  </div>

                  {/* Uncomment and replace with your actual image */}
                  {/* 
                  <img 
                    src="/path-to-your-image.jpg" 
                    alt="Thayanithi S" 
                    className="w-full h-full object-cover"
                  />
                  */}
                </div>
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Full Stack Developer
                </h3>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-lg">
                    Passionate about creating modern web applications with clean, efficient code.
                    I specialize in React, TypeScript, and Node.js to build scalable solutions.
                  </p>

                  <p>
                    With a strong foundation in both frontend and backend development,
                    I enjoy solving complex problems and bringing innovative ideas to life through technology.
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 max-md:flex max-md:flex-col items-center ">
                <motion.div
                  className="flex items-center gap-3 text-muted-foreground"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <span>Namakkal, Tamil Nadu, India</span>
                </motion.div>

                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <a
                    href="mailto:thayanithi2006s@gmail.com"
                    className="text-primary hover:text-primary/80 transition-colors duration-300 font-medium"
                  >
                    thayanithi2006s@gmail.com
                  </a>
                </motion.div>
              </div>

              <motion.div className="pt-4 max-md:flex max-md:flex-col items-center">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-primary text-primary-foreground cursor-pointer px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/25"
                >
                  Let's Work Together
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection