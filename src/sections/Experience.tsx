"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollAnimations";
import { useRef, useEffect, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { experiences, type ExperienceAchievement } from "@/content/experience";

function AchievementText({ achievement }: { achievement: ExperienceAchievement }) {
  const { text, highlight, suffix } = achievement;

  return (
    <span>
      {text}
      {highlight ? <span className="font-semibold text-white"> {highlight}</span> : null}
      {suffix}
    </span>
  );
}

export function ExperienceSection() {
  const containerRef = useScrollReveal();
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [dotTops, setDotTops] = useState<number[]>([]);

  useEffect(() => {
    const update = () => {
      const container = containerRef.current as unknown as HTMLElement | null;
      const containerRect = container
        ? container.getBoundingClientRect()
        : null;

      const positions = itemRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        // Position relative to the timeline container (no global scroll offset)
        if (!containerRect) return Math.max(0, rect.top);
        const top = rect.top - containerRect.top + (container?.scrollTop || 0);
        return Math.max(0, Math.round(top));
      });

      setDotTops(positions);
    };

    // run after a short delay so layout/calculations settle
    const t = setTimeout(update, 50);
    window.addEventListener("resize", update);
    // update on scroll as items may shift
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
    };
  }, [containerRef]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="experience"
      className="relative w-full py-20 md:py-32 bg-gradient-to-b from-black/50 to-black"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="Experience"
            title="My professional journey and growth"
            description="A look at the roles and challenges that shaped my frontend career."
          />
        </motion.div>

        {/* Timeline */}
        <motion.div
          ref={containerRef}
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -200px 0px" }}
        >
          {/* Vertical Timeline Line */}
          <motion.div
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 md:w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />

          {/* Timeline Items */}
          <div className="flex flex-col">
            {dotTops.length === experiences.length &&
              dotTops.map((top, i) => (
                <motion.div
                  key={`dot-${i}`}
                  className="absolute w-12 h-12 bg-black border-2 border-blue-500 rounded-full flex items-center justify-center z-10 hidden md:flex left-1/2 -translate-x-1/2"
                  style={{ top: top + 32 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="w-4 h-4 bg-blue-500 rounded-full" />
                </motion.div>
              ))}

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={cardVariants}
                data-reveal
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`relative pl-10 md:pl-0 md:w-[47%] mb-12 ${
                  index % 2 === 0 ? "md:ml-0 md:pr-6" : "md:ml-auto md:pl-6"
                }`}
              >
                {/* small mobile dot inside card (left) */}
                <motion.div
                  className="absolute w-10 h-10 bg-black border-2 border-blue-500 rounded-full flex items-center justify-center top-6 left-0 md:hidden z-10"
                  whileHover={{ scale: 1.1, borderColor: "#06b6d4" }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-4 h-4 bg-blue-500 rounded-full" />
                </motion.div>
                {/* Experience Card */}
                <motion.div
                  className="glass-effect rounded-xl p-6 sm:p-8 shadow-[0_0_30px_rgba(59,130,246,0.08)]"
                  whileHover={{ y: -5, borderColor: "rgba(59, 130, 246, 0.5)" }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-gradient mb-1">
                      {exp.position}
                    </h3>
                    <p className="text-gray-400 font-medium">{exp.company}</p>
                  </div>

                  {/* Period */}
                  <p className="text-sm text-gray-500 mb-6 font-space-mono tracking-wide">
                    {exp.period}
                  </p>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed text-[1rem]">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">
                      Key Achievements
                    </h4>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: index * 0.1 + i * 0.05,
                            duration: 0.5,
                          }}
                          viewport={{ once: true }}
                        >
                          <span className="text-blue-400 mt-1 text-base">
                            →
                          </span>
                          <AchievementText achievement={achievement} />
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
