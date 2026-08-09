"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface FocusItem {
  title: string;
  description: string;
  keyword: string;
}

export function AboutSection() {
  const [isPerformanceExpanded, setIsPerformanceExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsPerformanceExpanded(true);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const focusItems: FocusItem[] = [
    {
      title: "Performance",
      description:
        "I build interfaces that feel quick, smooth, and reliable even under real-world product pressure.",
      keyword: "performant",
    },
    {
      title: "Clean code",
      description:
        "I care deeply about readable systems, reusable patterns, and long-term maintainability.",
      keyword: "clean",
    },
    {
      title: "Thoughtful UI",
      description:
        "My work balances aesthetics with clarity, creating interfaces that feel intuitive and alive.",
      keyword: "thoughtful",
    },
    {
      title: "Optimization",
      description:
        "I constantly refine interactions, structure, and delivery so experiences stay elegant and efficient.",
      keyword: "optimized",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-20 md:py-32 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(180deg,_rgba(255,255,255,0.03),_transparent)]"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-3 text-white">
            <span className="text-gradient">About me</span>
          </h2>
          <p className="mx-auto mb-6 max-w-3xl text-xl md:text-2xl font-medium text-gray-200">
            I design and build interfaces that feel modern, fast, and
            effortless.
          </p>
          <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-gray-300">
            <p>
              I&apos;m a frontend engineer with 5+ years of experience creating
              polished user experiences for products that need to perform at a
              high level.
            </p>
            <p>
              I enjoy turning thoughtful ideas into clean, scalable UI systems
              with strong attention to detail, interaction quality, and product
              impact.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid gap-4 md:grid-cols-2"
        >
          {focusItems.map((item, index) => {
            const isPerformance = item.title === "Performance";
            const shouldReveal = isPerformance && isPerformanceExpanded;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.01, rotate: -0.5 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-cyan-200">
                      {item.keyword}
                    </span>
                  </div>

                  <div className="min-h-[1.75rem]">
                    {isPerformance ? (
                      <AnimatePresence initial={false}>
                        {shouldReveal ? (
                          <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.35 }}
                            className="text-sm leading-7 text-gray-300"
                          >
                            {item.description}
                          </motion.p>
                        ) : (
                          <motion.p
                            initial={{ opacity: 0.6 }}
                            animate={{ opacity: 1 }}
                            className="text-sm leading-7 text-gray-300/80"
                          >
                            {item.title} is where I focus on smooth, reliable
                            interfaces.
                          </motion.p>
                        )}
                      </AnimatePresence>
                    ) : (
                      <p className="text-sm leading-7 text-gray-300">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
