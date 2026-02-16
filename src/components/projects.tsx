"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { FolderOpen, ExternalLink, Github, Monitor } from 'lucide-react'
import Eqrev from '../assets/projects/eqrev.png';
import CNC from '../assets/projects/cnc.png';
import Bitlinks from '../assets/projects/bitlinks.png';
import Devrank from '../assets/projects/devrank.png';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "EQ REV",
      subtitle: "Quick Commerce Analytics",
      description: "EQREV specialize in scaling brands across Quick Commerce, we are not a traditional performance Marketing agency, EQREV are the strategic partner in your Quick Commerce growth.",
      technologies: ["React.js", "Chart.js", "Recharts", "Tailwind CSS", "Hero UI", "Zustand Store"],
      liveLink: "https://app.eqrev.com/",
      githubLink: "",
      image: Eqrev,
      position: "left"
    },
    {
      id: 2,
      title: "CNC Vault",
      subtitle: "CNC CONTROL HUB",
      description: "Secure access to centralized machine programs, PLC logic, and configuration management.",
      technologies: ["Next.js", "TypeScript", "Node.js", "Express.io", "MongoDB", "GCP", "ShadeCN"],
      liveLink: "https://cnc-machines.vercel.app/",
      githubLink: "",
      image: CNC,
      position: "right"
    },
    {
      id: 3,
      title: "Bitlinks",
      subtitle: "COLLEGE COMMUNITY NETWORK",
      description: "Modern portfolio website featuring smooth animations, dark/light themes, and responsive design. Showcases projects with detailed case studies, interactive elements, and optimized performance for excellent user experience.",
      technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript", "Vercel"],
      liveLink: "https://bitlinks.bitsathy.ac.in/",
      githubLink: "",
      image: Bitlinks,
      position: "left"
    },
    
    {
      id: 4,
      title: "Dev Rank",
      subtitle: "Developer Ranking Platform",
      description: "Connection of Users with GitHub, LeetCode, and coding profiles to showcase their skills. To Get ranked in our developer community and the top recruiters discover the modern talents.",
      technologies: ["Next.js", "Rapid API", "Data Scraping", "Tailwind CSS", "TypeScript", "Vercel"],
      liveLink: "https://dev-rank.vercel.app/",
      githubLink: "",
      image: Devrank,
      position: "right"
    },
    // {
    //   id: 4,
    //   title: "Molecular Solutions",
    //   subtitle: "BIOLOGY PRODUCT DISPLAY",
    //   description: "Biology-focused product showcase with embedded video demos, downloadable brochures, and responsive layout. The site features an iframe-based modal for media display, PDF downloads for product info, and a clean interface to help customers explore offerings in detail.",
    //   technologies: ["React", "iFrame", "PDF.js", "Responsive CSS", "JavaScript"],
    //   liveLink: "https://molecular-solutions.com",
    //   githubLink: "https://github.com/thayanithi/molecular-solutions",
    //   image: "/api/placeholder/600/400",
    //   position: "right"
    // },
    // {
    //   id: 5,
    //   title: "E Commerce Website",
    //   subtitle: "MODERN ONLINE STORE",
    //   description: "Feature-rich e-commerce platform with a responsive landing page displaying multiple products and an admin panel for managing users and listings. Built with modern tech, it includes secure authentication, database integration, and a clean, attractive UI.",
    //   technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Hero UI", "SQL ORM", "JWT"],
    //   liveLink: "https://ecommerce-store.com",
    //   githubLink: "https://github.com/thayanithi/ecommerce-store",
    //   image: "/api/placeholder/600/400",
    //   position: "left"
    // },
  ]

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

  const leftVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const rightVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="projects" className="max-md:py-10 md:py-15 scroll-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={leftVariants} className="text-center mb-20">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <FolderOpen className="w-4 h-4" />
              Featured Projects
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Featured <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcase of recent projects demonstrating technical skills and creative problem-solving
            </p>
          </motion.div>

          {/* Projects */}
          <div className="max-md:space-y-17 md:space-y-32">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={project.position === "left" ? leftVariants : rightVariants}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${project.position === "right" ? "lg:grid-flow-col-dense" : ""
                  }`}
              >
                {/* Project Info */}
                <div className={`space-y-6 ${project.position === "right" ? "lg:col-start-2" : ""}`}>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-lg">
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-sm font-medium border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/25"
                    >
                      <Monitor className="w-4 h-4" />
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 bg-card border border-border text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-accent/20 hover:border-primary/30 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Project Image */}
                <motion.div
                  variants={imageVariants}
                  className={`relative ${project.position === "right" ? "lg:col-start-1 lg:row-start-1" : ""}`}
                >
                  <div className="relative group">
                    {/* Browser Frame */}
                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                      {/* Browser Header */}
                      <div className="bg-muted/50 border-b border-border px-4 py-3 flex items-center gap-2">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <div className="flex-1 mx-4">
                          <div className="bg-background border border-border rounded-lg px-3 py-1 text-xs text-muted-foreground">
                            {project.liveLink}
                          </div>
                        </div>
                      </div>

                      {/* Project Screenshot */}
                      <div className="aspect-[2/1]  bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 relative overflow-hidden">
                        <img src={typeof project.image === "string" ? project.image : project.image.src} alt='img' className='w-full h-full objext-fit' />
                        {/* Overlay Effect */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full blur-sm group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/20 rounded-full blur-sm group-hover:scale-150 transition-transform duration-500 delay-100"></div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection