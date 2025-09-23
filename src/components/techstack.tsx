"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Sparkles } from 'lucide-react'
import ReactJs from '../assets/techstacks/react.png';
import NextJs from '../assets/techstacks/nextjs.png';
import Ts from '../assets/techstacks/ts.png';
import Js from '../assets/techstacks/js.png';
import Tailwind from '../assets/techstacks/tailwind.png';
import Node from '../assets/techstacks/node.png';
import Express from '../assets/techstacks/express.png';
import Mongo from '../assets/techstacks/mongo.png';
import Docker from '../assets/techstacks/docker.png';
import Postgresql from '../assets/techstacks/postgres.png';
import Mysql from '../assets/techstacks/mysql.png';
import Postman from '../assets/techstacks/postman.png';
import Vscode from '../assets/techstacks/vscode.png';
import Restapi from '../assets/techstacks/restapi.png';
import Github from '../assets/techstacks/github.png';
import Framer from '../assets/techstacks/framer.png';
import Figma from '../assets/techstacks/figma.png';
import Firebase from '../assets/techstacks/firebase.png';


const TechStackSection = () => {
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const technologies = [
    // Frontend
    { name: "React", category: "Frontend", color: "#61DAFB", icon: ReactJs },
    { name: "Next.js", category: "Frontend", color: "#000000", icon: NextJs },
    { name: "TypeScript", category: "Frontend", color: "#3178C6", icon: Ts },
    { name: "JavaScript", category: "Frontend", color: "#F7DF1E", icon: Js },
    { name: "Tailwind CSS", category: "Frontend", color: "#06B6D4", icon: Tailwind },
    { name: "Framer Motion", category: "Frontend", color: "#BB4B96", icon: Framer },

    // Backend
    { name: "Node.js", category: "Backend", color: "#339933", icon: Node },
    { name: "Express.js", category: "Backend", color: "#000000", icon: Express },
    { name: "REST APIs", category: "Backend", color: "#FF6B35", icon: Restapi },
    // { name: "GraphQL", category: "Backend", color: "#E10098", icon:  },

    // Database
    { name: "PostgreSQL", category: "Database", color: "#336791", icon: Postgresql },
    { name: "MongoDB", category: "Database", color: "#47A248", icon: Mongo },
    { name: "MySQL", category: "Database", color: "#4479A1", icon: Mysql },
    { name: "Firebase", category: "Database", color: "#FFCA28", icon: Firebase },

    // Tools
    { name: "Git", category: "Tools", color: "#F05032", icon: Github },
    { name: "Docker", category: "Tools", color: "#2496ED", icon: Docker },
    { name: "VS Code", category: "Tools", color: "#007ACC", icon: Vscode },
    { name: "Figma", category: "Tools", color: "#F24E1E", icon: Figma }
  ]

  const categories = ["Frontend", "Backend", "Database", "Tools"]
  const categoryColors = {
    Frontend: "from-blue-500 to-purple-600",
    Backend: "from-green-500 to-teal-600",
    Database: "from-orange-500 to-red-600",
    Tools: "from-purple-500 to-pink-600"
  }

  return (
    <section className="py-15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Code2 className="w-4 h-4" />
              Tech Stack
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Technologies I <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Love</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern tools and frameworks that power my development workflow
            </p>
          </motion.div>

          {/* Categories */}
          <div className="space-y-12">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={category}
                variants={itemVariants}
                className="space-y-6"
              >
                {/* Category Header */}
                <motion.div
                  className="flex items-center gap-3 mb-8"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`p-2 rounded-xl bg-gradient-to-r ${categoryColors[category]} shadow-lg`}>
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{category}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
                </motion.div>

                {/* Technologies Grid */}
                <motion.div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
                  variants={containerVariants}
                >
                  {technologies
                    .filter(tech => tech.category === category)
                    .map((tech, techIndex) => (
                      <motion.div
                        key={tech.name}
                        variants={cardVariants}
                        whileHover={{
                          scale: 1.05,
                          y: -5,
                          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-4 hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        {/* Background glow effect */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"
                          style={{ backgroundColor: tech.color }}
                        />

                        {/* Content */}
                        <div className="relative z-10 text-center space-y-3">
                          {/* Icon */}
                          <div className="text-3xl mb-2 group-hover:scale-110 flex items-center justify-center transition-transform duration-300">
                            <div className="w-[3.5rem] h-[3.5rem] flex items-center justify-center">
                              <img
                                src={tech.icon.src}
                                alt="icon"
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                          </div>

                          {/* Name */}
                          <div className="space-y-1">
                            <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors duration-300">
                              {tech.name}
                            </h4>

                            {/* Color indicator */}
                            <div
                              className="w-8 h-1 rounded-full mx-auto opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                              style={{ backgroundColor: tech.color }}
                            />
                          </div>
                        </div>

                        {/* Hover gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                      </motion.div>
                    ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="bg-card/50 border border-border/50 rounded-3xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-6 text-foreground">Core Development Skills</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Responsive Design", "RESTful APIs", "Version Control",
                  "Performance Optimization", "Testing", "Code Review"
                ].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                      transition: { delay: index * 0.1 }
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    viewport={{ once: true }}
                    className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 hover:border-primary/30 transition-all duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechStackSection