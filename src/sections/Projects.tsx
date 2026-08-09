"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollAnimations";
import ticTacToeImage from "@/assets/tic-tac-toe.png";
import memoryMatchImage from "@/assets/memory-match.png";
import type { ReactNode } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: ReactNode;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

function ProjectPreview({ type }: { type: "tic-tac-toe" | "memory-game" }) {
  const imageSrc = type === "tic-tac-toe" ? ticTacToeImage : memoryMatchImage;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/80 shadow-[0_20px_70px_rgba(2,8,23,0.7)]">
      <img
        src={imageSrc.src}
        alt={
          type === "tic-tac-toe"
            ? "Tic Tac Toe game preview"
            : "Memory Match game preview"
        }
        className="h-full w-full object-contain p-3"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useScrollReveal();

  const projects: Project[] = [
    {
      id: 1,
      title: "Tic Tac Toe",
      description:
        "A polished React game deployed with responsive gameplay and a clean UI, built for fast interaction and replayability.",
      image: <ProjectPreview type="tic-tac-toe" />,
      technologies: ["React", "JavaScript", "HTML/CSS"],
      githubUrl: "https://github.com/Goutam-Koturti/Tic-Tac-Toe",
      liveUrl: "https://goutamk-tic-tac-toe.netlify.app/",
      featured: true,
    },
    {
      id: 2,
      title: "Memory Game",
      description:
        "A React-based memory matching game featuring smooth animations, scoring logic, and responsive play on desktop and mobile.",
      image: <ProjectPreview type="memory-game" />,
      technologies: ["React", "JavaScript", "HTML/CSS"],
      githubUrl: "https://github.com/Goutam-Koturti/Memory-Game",
      liveUrl: "https://goutamk-memory-game.netlify.app/",
      featured: true,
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
      id="projects"
      className="relative w-full py-20 md:py-32 bg-gradient-to-b from-black to-black/50"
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
            <span className="text-gradient">Personal Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            React games built from scratch — click Preview to open the live app
            or Code to inspect the repository.
          </p>
        </motion.div>

        {/* Featured projects (large) */}
        <motion.div
          ref={containerRef}
          className="grid md:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -200px 0px" }}
        >
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                data-reveal
                className="group"
              >
                <motion.div
                  className="glass-effect rounded-xl overflow-hidden h-full flex flex-col"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image section */}
                  <div className="relative overflow-hidden h-72 bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4">
                    <motion.div
                      className="w-full h-full max-w-full overflow-hidden rounded-[1.25rem]"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                    >
                      {project.image}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-gradient transition-all">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-6 flex-grow">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-gray-300 hover:text-white transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={18} />
                        Code
                      </motion.a>
                      <div className="relative group/live">
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 hover:text-blue-300 transition-all button-glow"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink size={18} />
                          Preview
                        </motion.a>
                        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-blue-400/30 bg-slate-900/95 px-3 py-1 text-xs text-blue-200 opacity-0 shadow-lg transition-all duration-200 group-hover/live:opacity-100">
                          Open live preview
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
