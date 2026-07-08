"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Coffee, Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/dharnish566",
      label: "GitHub",
      bg: "hover:bg-black",
      iconHover: "group-hover:text-white",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/dharnish566",
      label: "LinkedIn",
      bg: "hover:bg-[#0077b5]", // LinkedIn blue
      iconHover: "group-hover:text-white",
    },
    {
      icon: Code2,
      href: "https://leetcode.com/u/dharnish_56644",
      label: "LeetCode",
      bg: "hover:bg-[#ffa116]",
      iconHover: "group-hover:text-white",
    },
    {
      icon: Mail,
      href: "mailto:pdharnishdharnish@gmail.com",
      label: "Email",
      bg: "hover:bg-gray-500",
      iconHover: "group-hover:text-white",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="relative  text-foreground overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0">
          {/* Animated floating shapes */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-primary/10"
              style={{
                width: 10 * 100 + 50,
                height: 10 * 100 + 50,
                left: `${10 * 100}%`,
                top: `${10 * 100}%`,
              }}
              animate={{
                y: [-20, -40, -20],
                x: [-10, 10, -10],
                opacity: [0.3, 0.6, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + 10 * 2,
                repeat: Infinity,
                delay: 10 * 2,
                ease: "easeInOut"
              }}
            />
          ))}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </div>

        {/* Large Portfolio Text - Contained within footer */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            className="transform translate-y-1/3"
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-foreground/5 select-none tracking-wider">
              PORTFOLIO
            </h1>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            {/* Inspirational Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <blockquote className="text-lg sm:text-xl font-medium text-foreground mb-4 italic">
                "The best way to predict the future is to create it."
              </blockquote>
              <cite className="text-sm text-muted-foreground">- Peter Drucker</cite>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-center items-center gap-4 flex-wrap"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className={`p-4 bg-card/20 rounded-full border border-border/50 transition-all duration-300 group backdrop-blur-sm ${social.bg}`}
                  aria-label={social.label}
                >
                  <social.icon
                    className={`w-6 h-6 text-foreground transition-colors duration-300 ${social.iconHover}`}
                  />
                </motion.a>
              ))}
            </motion.div>

            {/* Coffee Reference */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-2 text-muted-foreground"
            >
              <Coffee className="w-5 h-5 text-primary" />
              <span className="text-sm">Fueled by ∞ cups of coffee & passion for code</span>
            </motion.div>

            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="text-sm text-muted-foreground pt-6 border-t border-border/30"
            >
              <p>© {currentYear} Dharnish P. All rights reserved.</p>
              <p className="mt-2 text-xs">Built with Next.js & Tailwind CSS</p>
            </motion.div>
          </motion.div>
        </div>
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
          transition={{ delay: 1.8, duration: 0.6, type: "spring", stiffness: 200 }}
          className="absolute cursor-pointer bottom-10 right-10 z-50 p-2 bg-primary text-primary-foreground rounded-full shadow-2xl hover:shadow-primary/25 transition-all duration-300 backdrop-blur-sm border border-primary/20"
        >
          <ArrowUp className="w-7 h-7 text-white" />
        </motion.button>
      </footer>

      {/* Floating Name - Only shows on portfolio page */}
      {/* <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 1, type: "spring", stiffness: 100 }}
        className="fixed bottom-8 left-8 z-50 hidden lg:block"
      >
        <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-2xl shadow-2xl backdrop-blur-sm border border-primary/20">
          <div className="text-white font-black text-lg tracking-wider">
            DHARNISH P
          </div>
          <div className="text-white/80 text-xs mt-1">
            Full Stack Developer
          </div>
        </div>
      </motion.div> */}

      {/* Floating Back to Top */}

    </>
  )
}

export default Footer