"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, ExternalLink, Calendar, Play, Pause } from 'lucide-react'

const CertificationsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const certifications = [
    {
      id: 1,
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      issueDate: "March 2024",
      credentialId: "AWS-CP-2024-001",
      description: "Foundational understanding of AWS Cloud services, security, architecture, pricing, and support. Demonstrates knowledge of cloud concepts and AWS services.",
      skills: ["Cloud Computing", "AWS Services", "Security", "Pricing Models"],
      verifyLink: "https://aws.amazon.com/verification/cp-2024-001",
      image: "/api/placeholder/400/300",
      color: "from-orange-500 to-yellow-500"
    },
    {
      id: 2,
      title: "React Developer Certification",
      issuer: "Meta (Facebook)",
      issueDate: "January 2024", 
      credentialId: "META-REACT-2024-007",
      description: "Advanced React development skills including hooks, context, performance optimization, and modern React patterns. Covers state management and component architecture.",
      skills: ["React.js", "Hooks", "State Management", "Component Design"],
      verifyLink: "https://meta.com/certificates/react-2024-007",
      image: "/api/placeholder/400/300",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: "Full Stack Web Development",
      issuer: "freeCodeCamp",
      issueDate: "November 2023",
      credentialId: "FCC-FSWD-2023-445",
      description: "Comprehensive full-stack development certification covering frontend and backend technologies, databases, APIs, and deployment strategies.",
      skills: ["JavaScript", "Node.js", "MongoDB", "React", "Express.js"],
      verifyLink: "https://freecodecamp.org/certification/fswd-2023-445",
      image: "/api/placeholder/400/300",
      color: "from-green-500 to-emerald-500"
    }
  ]

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % certifications.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isAutoPlaying, certifications.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % certifications.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + certifications.length) % certifications.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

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

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  return (
    <section className="py-15 scroll-section ">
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
              <Award className="w-4 h-4" />
              Certifications
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Professional <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Credentials</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Certified expertise in modern web technologies and cloud platforms
            </p>
          </motion.div>

          {/* Slider Container */}
          <motion.div variants={itemVariants} className="relative">
            {/* Main Slider */}
            <div className="relative h-[500px] lg:h-[400px] overflow-hidden rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-2xl">
              <AnimatePresence mode="wait" custom={1}>
                <motion.div
                  key={currentSlide}
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="absolute inset-0"
                >
                  <div className="grid lg:grid-cols-2 h-full">
                    {/* Certificate Image */}
                    <div className={`relative bg-gradient-to-br ${certifications[currentSlide].color} p-8 flex items-center justify-center`}>
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="relative z-10 text-center text-white space-y-4">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                          <Award className="w-10 h-10 text-white" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-2xl lg:text-3xl font-bold">
                            {certifications[currentSlide].title}
                          </h3>
                          <p className="text-white/80 text-lg">
                            {certifications[currentSlide].issuer}
                          </p>
                        </div>
                        {/* Certificate placeholder */}
                        <div className="w-full max-w-xs aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 flex items-center justify-center mt-6">
                          <div className="text-center">
                            <Award className="w-12 h-12 text-white/60 mx-auto mb-2" />
                            <p className="text-white/60 text-sm">Certificate Image</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Issued: {certifications[currentSlide].issueDate}</span>
                        </div>
                        
                        <p className="text-muted-foreground leading-relaxed">
                          {certifications[currentSlide].description}
                        </p>
                      </div>

                      {/* Skills */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">Key Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {certifications[currentSlide].skills.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Credential Info & Verify Link */}
                      <div className="space-y-4">
                        <div className="text-sm text-muted-foreground">
                          <span className="font-medium">Credential ID:</span> {certifications[currentSlide].credentialId}
                        </div>
                        
                        <motion.a
                          href={certifications[currentSlide].verifyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/25"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Verify Certificate
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card transition-colors shadow-lg z-10"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card transition-colors shadow-lg z-10"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-center gap-6 mt-8">
              {/* Slide Indicators */}
              <div className="flex gap-3">
                {certifications.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-primary scale-125' 
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                  />
                ))}
              </div>

              {/* Auto-play Toggle */}
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="p-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card transition-colors"
              >
                {isAutoPlaying ? (
                  <Pause className="w-4 h-4 text-foreground" />
                ) : (
                  <Play className="w-4 h-4 text-foreground" />
                )}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: `${((currentSlide + 1) / certifications.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CertificationsSection