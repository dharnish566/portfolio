'use client';

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, X, Calendar, FolderOpen, Code2, GitBranch, Trophy, ChevronDown } from 'lucide-react'

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Get resume link from environment variable or fallback
  const resumeLink = process.env.NEXT_PUBLIC_RESUME_DRIVE_LINK || "https://drive.google.com/file/d/1JENCM-tQ6mBV70w5E5YD53M9k4PfJMaT/view?usp=drive_link";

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const titleVariants = {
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

  const leftStats = [
    { value: "1+", label: "YEARS EXPERIENCE", icon: Calendar },
    { value: "4+", label: "PROJECTS COMPLETED", icon: FolderOpen }
  ]

  const rightStats = [
    { value: "30K+", label: "LINES OF CODE", icon: Code2 },
    { value: "1.5K+", label: "COMMITS", icon: GitBranch },
    { value: "200+", label: "DSA PROBLEMS", icon: Trophy }
  ]

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Desktop Hero Section - Hidden on Mobile */}
      <section className="min-h-screen bg-background text-foreground mt-3 relative overflow-hidden flex items-center hidden md:flex">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />

        {/* Animated Background Dots */}
        <div className="absolute inset-0">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0.2, 0.6, 0.2],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Mouse Follower Effect */}
        <motion.div
          className="absolute pointer-events-none"
          animate={{
            x: mousePosition.x - 100,
            y: mousePosition.y - 100,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
        >
          <div className="w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
        </motion.div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center justify-center min-h-screen py-20">
            {/* Top Badge */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 bg-card/50 border border-border/50 rounded-full px-4 py-2 text-sm backdrop-blur-sm">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary font-medium">PORTFOLIO 2025</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-foreground">THAYANITHI</span>
              </div>
            </motion.div>

            {/* Main Content Container */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center space-y-8 max-w-6xl mx-auto"
            >
              {/* Main Title */}
              <motion.div variants={titleVariants} className="space-y-4">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none tracking-tight">
                  <div className='flex gap-3'>
                    <span className="block text-foreground">FULL</span>
                    <span className="block">
                      <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">STACK</span>
                    </span>
                  </div>
                  <span className="block text-foreground ml-20">DEVELOPER</span>
                </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              >
                Specializing in modern React applications, full-stack development, and innovative user interfaces that bring ideas to life.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2"
              >
                <motion.a
                  href={resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="relative z-20 group bg-primary text-white px-6 py-3 rounded-full font-medium text-lg flex items-center justify-center gap-3 hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/25 cursor-pointer"
                  style={{ textDecoration: 'none' }}
                >
                  <span>My Resume</span>
                  <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                </motion.a>


                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToContact();
                  }}
                  className="relative z-20 group bg-transparent border-2 border-border text-foreground px-6 py-3 rounded-full font-medium text-lg flex items-center justify-center gap-3 hover:border-primary hover:bg-accent/10 transition-all duration-300 cursor-pointer"
                >
                  <span>Contact Me</span>
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                </motion.button>

              </motion.div>
            </motion.div>

            {/* Bottom Stats Section */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="w-full -mt-47"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-end">
                {/* Left Stats */}
                <div className="space-y-8 lg:text-left text-center">
                  {leftStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="group space-y-2 cursor-pointer"
                    >
                      <div className="flex items-center lg:justify-start justify-center gap-3">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-black">
                          <span className="text-foreground group-hover:text-primary transition-colors duration-300">
                            {stat.value.split('+')[0]}
                          </span>
                          {stat.value.includes('+') && (
                            <span className="text-primary">+</span>
                          )}
                        </div>
                        <div className="p-2 bg-card/50 border border-border/50 rounded-lg group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                          <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                        </div>
                      </div>
                      <p className="text-xs font-bold text-muted-foreground tracking-wider group-hover:text-foreground transition-colors duration-300">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Center - Scroll Down */}
                <motion.div
                  variants={itemVariants}
                  className="text-center space-y-4 hidden lg:block"
                >
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="cursor-pointer group"
                    onClick={scrollToAbout}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300 tracking-wider">
                        SCROLL DOWN
                      </span>
                      <div className="p-3 bg-card/30 border border-border/30 rounded-full group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                        <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Right Stats */}
                <div className="space-y-8 lg:text-right text-center">
                  {rightStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, x: -10 }}
                      className="group space-y-2 cursor-pointer"
                    >
                      <div className="flex items-center lg:justify-end justify-center gap-3">
                        <div className="lg:order-2 order-1 text-3xl sm:text-4xl lg:text-5xl font-black">
                          <span className="text-foreground group-hover:text-primary transition-colors duration-300">
                            {stat.value.split('+')[0]}
                          </span>
                          {stat.value.includes('+') && (
                            <span className="text-primary">+</span>
                          )}
                        </div>
                        <div className="lg:order-1 order-2 p-2 bg-card/50 border border-border/50 rounded-lg group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                          <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                        </div>
                      </div>
                      <p className="text-xs font-bold text-muted-foreground tracking-wider group-hover:text-foreground transition-colors duration-300">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mobile Scroll Down */}
              <motion.div
                variants={itemVariants}
                className="text-center mt-12 lg:hidden"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="cursor-pointer group"
                  onClick={scrollToAbout}
                >
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300 tracking-wider">
                      SCROLL DOWN
                    </span>
                    <div className="p-3 bg-card/30 border border-border/30 rounded-full group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                      <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* Mobile Hero Section - Visible only on Mobile */}
      <section className="min-h-screen bg-background text-foreground relative overflow-hidden flex items-center md:hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-5, -15, -5],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center justify-center min-h-screen py-16 text-center"
          >
            {/* Mobile Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 bg-card/60 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 text-xs">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary font-medium">THAYANITHI 2025</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-foreground">DEVELOPER</span>
              </div>
            </motion.div>

            {/* Mobile Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-6"
            >
              <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
                <span className="block text-foreground">FULL</span>
                <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  STACK
                </span>
                <span className="block text-foreground">DEVELOPER</span>
              </h1>
            </motion.div>

            {/* Mobile Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-base text-muted-foreground mb-8 max-w-sm leading-relaxed"
            >
              Specializing in modern React applications and full-stack development
            </motion.p>

            {/* Mobile Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="grid grid-cols-2 gap-4 mb-8 w-full max-w-xs"
            >
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-primary mb-1">1.5+</div>
                <div className="text-xs text-muted-foreground">Years Exp</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-primary mb-1">30K+</div>
                <div className="text-xs text-muted-foreground">Lines Code</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-primary mb-1">5+</div>
                <div className="text-xs text-muted-foreground">Projects</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-primary mb-1">200+</div>
                <div className="text-xs text-muted-foreground">DSA Solved</div>
              </div>
            </motion.div>

            {/* Mobile Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col gap-3 w-full max-w-xs"
            >
              <motion.a
                href={resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                style={{ textDecoration: 'none' }}
              >
                <span>View Resume</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>

              <motion.button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="bg-transparent border-2 border-border text-foreground px-6 py-3 rounded-full font-semibold text-sm hover:border-primary hover:bg-primary/5 transition-all duration-300 cursor-pointer"
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Mobile Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-12"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="cursor-pointer group"
                onClick={scrollToAbout}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs text-muted-foreground">Scroll Down</span>
                  <div className="p-2 bg-card/30 border border-border/30 rounded-full">
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default HeroSection