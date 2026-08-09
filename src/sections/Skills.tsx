"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollAnimations";
import { Code2, Palette, Zap, Globe } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

export function SkillsSection() {
  const containerRef = useScrollReveal();

  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend Development",
      icon: <Code2 size={32} />,
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML/CSS",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Animation & Interactions",
      icon: <Zap size={32} />,
      skills: [
        "Framer Motion",
        "GSAP",
        "Three.js",
        "React Three Fiber",
        "Web Animations",
      ],
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Design & UX",
      icon: <Palette size={32} />,
      skills: [
        "UI Design",
        "UX Research",
        "Figma",
        "Design Systems",
        "Accessibility (A11y)",
      ],
      color: "from-pink-500 to-rose-600",
    },
    {
      title: "Backend Fundamentals",
      icon: <Globe size={32} />,
      skills: [
        "Node.js",
        "Express.js",
        "Java",
        "MongoDB",
        "PostgreSQL",
        "API Integration",
      ],
      color: "from-cyan-500 to-blue-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="skills"
      className="relative w-full py-20 md:py-32 bg-gradient-to-b from-black/50 to-black"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-4">
            <span className="text-gradient">Core Competencies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Skills across frontend, backend fundamentals, UI/UX, and tooling for
            modern web applications
          </p>
        </motion.div>

        {/* Skills grid */}
        <motion.div
          ref={containerRef}
          className="grid md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              data-reveal
            >
              <motion.div
                className="group glass-effect rounded-xl p-8 h-full hover:border-transparent transition-all duration-300"
                initial={{ borderColor: "rgba(255,255,255,0.1)" }}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(255,255,255,0.2)",
                  boxShadow: `0 0 20px rgba(59, 130, 246, 0.3)`,
                }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {category.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.1 + skillIndex * 0.05,
                        duration: 0.5,
                      }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <motion.div
                        className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        whileInView={{ scale: 1 }}
                        initial={{ scale: 0 }}
                      />
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech icons - Visual representation */}
        <motion.div
          className="glass-effect rounded-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Technologies I Love
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
            {[
              { icon: "⚛️", label: "React" },
              { icon: "▲", label: "Next.js" },
              { icon: "TS", label: "TypeScript" },
              { icon: "🎨", label: "Tailwind" },
              { icon: "✨", label: "Framer" },
              { icon: "🔧", label: "GSAP" },
              { icon: "🎮", label: "Three.js" },
              { icon: "📦", label: "Node.js" },
              { icon: "🐙", label: "Git" },
              { icon: "🐳", label: "Docker" },
              { icon: "☁️", label: "AWS" },
              { icon: "🧪", label: "Testing" },
            ].map((tech, index) => (
              <motion.div
                key={tech.label}
                className="flex flex-col items-center justify-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(255,255,255,0.15)",
                }}
              >
                <span className="text-2xl mb-2">{tech.icon}</span>
                <span className="text-xs text-gray-400 group-hover:text-white text-center transition-colors">
                  {tech.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
