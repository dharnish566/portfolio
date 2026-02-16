"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, ExternalLink, Calendar, Play, Pause, FileText } from 'lucide-react'

// Import certificate images
import Crayond from '../assets/cert/crayon.jpg'
import NaalaiyaKalam from '../assets/cert/naalaiyakalam.jpg'
import Sakthi from '../assets/cert/sakthi.jpg'
import JavaNptel from '../assets/cert/nptel_java.png'
import CyberSecurity from '../assets/cert/cisco_cybersecurity.png'
import OperatingSystem from '../assets/cert/cisco_operating_system.png'

const CertificationsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const certifications = [
    {
      id: 1,
      title: "Crayon'd Full-Stack Internship",
      issuer: "Crayon'd",
      type: "Internship Certificate",
      issueDate: "July 30, 2025",
      duration: "September 19th 2024 to April 5th 2025",
      description: "Completed internship in Full-Stack Development Program with rigorous learning sessions and real-world product development experience.",
      skills: ["Realworld Products", "Continuous Learning", "Practical Applications"],
      verifyLink: "https://drive.google.com/file/d/1-d3c5aEl6tAkJB7wDBzjC3XjoTqZ5Vlx/view?usp=sharing",
      certificateId: "CFSDP2025-030",
      image: Crayond,
      color: "from-orange-400 to-yellow-500",
      authority: "Makesh, Founder & Chief Executive Officer"
    },
    {
      id: 4,
      title: "Programming in Java - NPTEL",
      issuer: "NPTEL (IIT Kharagpur)",
      type: "Successful Completion Certificate",
      issueDate: "December 2025",
      duration: "12 Weeks Online Course",
      description: "Successfully completed the Programming in Java course offered by NPTEL.",
      skills: ["Java Programming", "Object-Oriented Programming", "Problem Solving"],
      verifyLink: "https://drive.google.com/file/d/1tHdpUwtor0LuE-72HUxX5ygS3e9PdLpP/view?usp=drive_link",
      certificateId: "NPTEL25CS11OS364600620",
      image: JavaNptel,
      color: "from-green-500 to-teal-600",
      authority: "Prof. Haimanti Banerji - Coordinator NPTEL (IIT Kharagpur)"
    },
    {
      id: 2,
      title: "Sakthi Hackathon 1.0",
      issuer: "Dr. Mahalingam College of Engineering and Technology",
      type: "Certificate of Appreciation",
      issueDate: "August 13-14, 2025",
      duration: "24 Hours National Level Event",
      description: "Recognized for valuable participation and performance in 24 Hours National Level hackathon with exceptional problem-solving skills.",
      skills: ["Problem Solving", "Team Collaboration", "Innovation"],
      verifyLink: "https://drive.google.com/file/d/1B-jBGFFs8bdPeSWUGYderobdJenUGmc7/view?usp=sharing",
      certificateId: "SAKTHI-2025",
      image: Sakthi,
      color: "from-blue-500 to-purple-600",
      authority: "Dr. R. Sudhakar (Associate Dean) & Dr. P. Govindasamy (Principal)"
    },
    {
      id: 5,
      title: "Introduction to Cybersecurity - Cisco",
      issuer: "Cisco Networking Academy",
      type: "Successful Completion Certificate",
      issueDate: "4th February 2026",
      duration: "",
      description: "Successfully completed the Introduction to Cybersecurity course offered by Cisco Networking Academy.",
      skills: ["Cybersecurity Fundamentals", "Network Security", "Threat Detection"],
      verifyLink: "https://drive.google.com/file/d/1PmtVWuhU5eeeBoJdVZ3uf4NR4Fw62i7E/view?usp=drive_link",
      certificateId: "",
      image: CyberSecurity,
      color: "from-green-500 to-teal-600",
      authority: "Lynn Bloomer - Director Cisco Networking Academy"
    },
    {
      id: 6,
      title: "Operating System Basics - Cisco",
      issuer: "Cisco Networking Academy",
      type: "Successful Completion Certificate",
      issueDate: "14th February 2025",
      duration: "",
      description: "Successfully completed the Operating System Basics course offered by Cisco Networking Academy.",
      skills: ["Operating Systems", "System Architecture", "Performance Optimization"],
      verifyLink: "https://drive.google.com/file/d/1GDhPU0unR3oJLb7QuczWw60qNs4IrWoL/view?usp=drive_link",
      certificateId: "",
      image: OperatingSystem,
      color: "from-green-500 to-teal-600",
      authority: "Naveena S"
    },
    {
      id: 3,
      title: "Naalaiya Kalam'24",
      issuer: "Bannari Amman Institute of Technology",
      type: "Certificate of Participation",
      issueDate: "November 2024",
      duration: "Event organized by Makkal Sinthanai Peravai",
      description: "Participated in NAALAIYA KALAM'24 event focusing on educational and cultural development initiatives.",
      skills: ["Leadership", "Community Engagement", "Cultural Awareness"],
      verifyLink: "https://drive.google.com/file/d/1NezEzSW5ofoVTeUNdkD72wMatQ1tsZYt/view?usp=sharing",
      certificateId: "NK2024-PARTICIPATION",
      image: NaalaiyaKalam,
      color: "from-green-500 to-teal-600",
      authority: "Ms Prasannakiruba G S & Dr Kalaiyarasi M (Co-ordinators)"
    },
  ]

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % certifications.length)
      }, 20000)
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
    <section className="max-md:py-10 md:py-20 scroll-section bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full px-[6%]"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Award className="w-4 h-4" />
              Certifications & Achievements
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Certifications & <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Certified expertise and achievements in technology and innovation
            </p>
          </motion.div>

          {/* Slider Container */}
          <motion.div variants={itemVariants} className="relative">
            {/* Main Slider */}
            <div className="relative h-[600px] lg:h-[500px] overflow-hidden rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-2xl">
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
                    {/* Certificate Image Display */}
                    <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
                      {/* Certificate Image */}
                      <div className="w-full h-full bg-background rounded-xl shadow-2xl overflow-hidden border border-border/20 relative group">
                        <img
                          src={certifications[currentSlide].image.src || certifications[currentSlide].image}
                          alt={`${certifications[currentSlide].title} Certificate`}
                          className="w-full h-full object-fill rounded-xl p-1 transition-transform duration-300 group-hover:scale-105"
                        />

                        {/* Drive Link Overlay */}
                        <motion.a
                          href={certifications[currentSlide].verifyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                            <ExternalLink className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-primary">View in Drive</span>
                          </div>
                        </motion.a>
                      </div>

                      {/* Floating Certificate Type Badge */}
                      <div className="absolute top-6 left-6 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                        Certifications
                      </div>

                      {/* <div className="absolute bottom-9 right-6 bg-card/90 backdrop-blur-sm text-muted-foreground px-3 py-1 rounded-full text-xs font-mono border border-border/50">
                        ID: {certifications[currentSlide].certificateId}
                      </div> */}
                    </div>

                    {/* Certificate Details */}
                    <div className="p-8 lg:p-12 flex flex-col justify-start space-y-6 bg-card/30">
                      {/* Header Section */}
                      <div className="space-y-3">
                        <h3 className="text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                          {certifications[currentSlide].title}
                        </h3>
                        <p className="text-lg font-semibold text-primary">
                          {certifications[currentSlide].issuer}
                        </p>
                      </div>

                      {/* Meta Information */}
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <div className="space-y-1">
                            <div className="text-sm font-medium text-foreground">Issued: {certifications[currentSlide].issueDate}</div>
                            {certifications[currentSlide].duration && (
                              <div className="text-sm text-muted-foreground">Duration: {certifications[currentSlide].duration}</div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-3">
                        <p className="text-muted-foreground leading-relaxed">
                          {certifications[currentSlide].description}
                        </p>

                        {certifications[currentSlide].authority && (
                          <div className="text-sm text-muted-foreground pt-2 border-t border-border/30">
                            <span className="font-medium">Authority:</span> {certifications[currentSlide].authority}
                          </div>
                        )}
                      </div>

                      {/* Skills */}
                      <div className="space-y-3">
                        <h4 className="font-semibold text-foreground flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          Key Skills & Areas
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {certifications[currentSlide].skills.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-all duration-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Button */}
                      {/* <div className="pt-4">
                        <motion.a
                          href={certifications[currentSlide].verifyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/25"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Certificate
                        </motion.a>
                      </div> */}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/90 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card cursor-pointer transition-all duration-300 shadow-lg z-10 hover:scale-110"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/90 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card cursor-pointer transition-all duration-300 shadow-lg z-10 hover:scale-110"
                aria-label="Next certificate"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-center gap-6 mt-8">
              {/* Slide Indicators */}
              <div className="flex gap-3">
                {certifications.map((cert, index) => (
                  <button
                    key={cert.id}
                    onClick={() => goToSlide(index)}
                    className={`group relative transition-all duration-300 ${index === currentSlide ? 'scale-110' : 'hover:scale-105'
                      }`}
                    aria-label={`View ${cert.title}`}
                  >
                    <div className={`w-4 h-4 rounded-full transition-all duration-300 ${index === currentSlide
                        ? 'bg-primary shadow-lg shadow-primary/25'
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`} />
                    {/* Tooltip */}
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg px-2 py-1 text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10">
                      {cert.title}
                    </div>
                  </button>
                ))}
              </div>

              {/* Auto-play Toggle */}
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="p-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:bg-card transition-all duration-300 hover:scale-110"
                aria-label={isAutoPlaying ? "Pause auto-play" : "Resume auto-play"}
              >
                {isAutoPlaying ? (
                  <Pause className="w-4 h-4 text-foreground" />
                ) : (
                  <Play className="w-4 h-4 text-foreground" />
                )}
              </button>
            </div>

            {/* Progress Bar */}
            {/* <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: "0%" }}
                animate={{ width: `${((currentSlide + 1) / certifications.length) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>

            <div className="text-center mt-4">
              <span className="text-sm text-muted-foreground font-mono">
                {currentSlide + 1} / {certifications.length}
              </span>
            </div> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CertificationsSection