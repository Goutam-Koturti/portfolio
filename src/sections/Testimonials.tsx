"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative w-full py-20 md:py-28 bg-gradient-to-b from-black/70 to-black"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="What people say"
            title="Kind words from collaborators"
            description="A few reflections from people who have worked with me and seen the care behind the work."
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-8 border border-white/10"
            >
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6 font-playfair italic">
                “{item.quote}”
              </p>
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-cyan-400">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
