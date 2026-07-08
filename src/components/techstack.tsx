"use client"

import React from 'react'
import { Code2, Database, Wrench, FileCode } from 'lucide-react'

const TechStackSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  }

  const technologies = [
    // Frontend
    { name: "React", category: "Frontend", color: "#61DAFB" },
    { name: "Next.js", category: "Frontend", color: "#000000" },
    { name: "TypeScript", category: "Frontend", color: "#3178C6" },
    { name: "JavaScript", category: "Frontend", color: "#F7DF1E" },
    { name: "Tailwind", category: "Frontend", color: "#06B6D4" },
    { name: "CSS3", category: "Frontend", color: "#1572B6" },
    { name: "HTML5", category: "Frontend", color: "#E34F26" },

    // Backend
    { name: "Node.js", category: "Backend", color: "#339933" },
    { name: "expr", category: "Backend", color: "#000000" },
    { name: "Express", category: "Backend", color: "#000000" },
    { name: "Flask", category: "Backend", color: "#000000" },
    { name: "Python", category: "Backend", color: "#3776AB" },

    // Databases
    { name: "MongoDB", category: "Databases", color: "#47A248" },
    { name: "MySQL", category: "Databases", color: "#4479A1" },
    { name: "PostgreSQL", category: "Databases", color: "#336791" },

    // Languages
    { name: "Python", category: "Languages", color: "#3776AB" },
    { name: "Java", category: "Languages", color: "#007396" },
    { name: "JavaScript", category: "Languages", color: "#F7DF1E" },
    { name: "TypeScript", category: "Languages", color: "#3178C6" },
    { name: "C", category: "Languages", color: "#A8B9CC" },
    { name: "C++", category: "Languages", color: "#00599C" },

    // Testing & Automation
    { name: "Selenium", category: "Testing & Automation", color: "#43B02A" },

    // Design & Tools
    { name: "Figma", category: "Design & Tools", color: "#F24E1E" },
    { name: "Git", category: "Design & Tools", color: "#F05032" },
    { name: "GitHub", category: "Design & Tools", color: "#181717" },
    { name: "VS Code", category: "Design & Tools", color: "#007ACC" },
    { name: "Postman", category: "Design & Tools", color: "#FF6C37" }
  ];

  const categories = [
    { name: "Frontend", icon: Code2, gradient: "from-blue-500 to-indigo-600" },
    { name: "Backend", icon: Code2, gradient: "from-green-500 to-teal-600" },
    { name: "Databases", icon: Database, gradient: "from-orange-500 to-red-600" },
    { name: "Languages", icon: FileCode, gradient: "from-purple-500 to-pink-600" },
    { name: "Testing & Automation", icon: Wrench, gradient: "from-cyan-500 to-blue-600" },
    { name: "Design & Tools", icon: Wrench, gradient: "from-amber-500 to-orange-600" }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 hover:bg-primary/20 transition-colors">
              <Code2 className="w-4 h-4" />
              Tech Stack
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Technologies I{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Work With
              </span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              I craft engaging and functional websites using modern technologies, combining clean code with creative design to bring ideas to life.
            </p>
          </div>

          {/* Categories */}
          <div className="space-y-10 sm:space-y-12 lg:space-y-16">
            {categories.map((category) => {
              const Icon = category.icon
              const categoryTechs = technologies.filter(tech => tech.category === category.name)

              // Only render category if it contains technologies
              if (categoryTechs.length === 0) return null;

              return (
                <div key={category.name} className="space-y-6">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6 sm:mb-8">
                    <div className={`p-2 rounded-xl bg-gradient-to-r ${category.gradient} shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                      {category.name}
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
                  </div>

                  {/* Technologies Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                    {categoryTechs.map((tech) => (
                      <div
                        key={tech.name}
                        className="group relative bg-card border border-border rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
                      >
                        {/* Background glow effect */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-xl sm:rounded-2xl dark:opacity-0 dark:group-hover:opacity-10"
                          style={{ backgroundColor: tech.color }}
                        />

                        {/* Content */}
                        <div className="relative z-10 text-center py-2">
                          {/* Name */}
                          <h4 className="font-bold text-sm sm:text-base text-foreground transition-all duration-300 line-clamp-2">
                            {tech.name}
                          </h4>
                        </div>

                        {/* Hover gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl sm:rounded-2xl" />
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Skills Summary */}
          <div className="mt-12 sm:mt-16 text-center">
            <div className="bg-card/50 border border-border rounded-2xl sm:rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-foreground">
                Core Development Skills
              </h3>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {[
                  "Full Stack Development",
                  "Responsive Design",
                  "RESTful APIs",
                  "Database Design",
                  "Version Control",
                  "Performance Optimization",
                  "Testing & Debugging",
                  "UI Components Building",
                  "API Integration",
                  "Serverless Functions",
                  "Team Collaboration",
                  "Problem Solving",
                ].map((skill, index) => (
                  <span
                    key={skill}
                    className="bg-primary/10 text-primary px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium border border-primary/20 hover:bg-primary/20 hover:border-primary/30 transition-all duration-200 hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: "Languages", count: "6", gradient: "from-blue-500 to-purple-600" },
              { label: "Frameworks", count: "6", gradient: "from-green-500 to-teal-600" },
              { label: "Databases", count: "3", gradient: "from-orange-500 to-red-600" },
              { label: "Tools", count: "6", gradient: "from-purple-500 to-pink-600" }
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.count}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStackSection