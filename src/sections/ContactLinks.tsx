"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Phone, Mail } from "lucide-react";

const contactLinks = [
  {
    label: "GitHub",
    value: "github.com/Goutam-Koturti",
    href: "https://github.com/Goutam-Koturti",
    icon: <Github size={24} />,
  },
  {
    label: "Email",
    value: "goutam.koturti@gmail.com",
    href: "mailto:goutam.koturti@gmail.com",
    icon: <Mail size={24} />,
  },
  {
    label: "Phone",
    value: "+91 89840 88700",
    href: "tel:+918984088700",
    icon: <Phone size={24} />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/goutam-koturti",
    href: "https://linkedin.com/in/goutam-koturti",
    icon: <Linkedin size={24} />,
  },
];

export function ContactLinksSection() {
  return (
    <section
      id="contact"
      className="relative w-full py-20 md:py-28 bg-gradient-to-b from-black/70 to-black"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">
            Get in touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">
            <span className="text-gradient">Let&apos;s connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Open to thoughtful collaborations, meaningful opportunities, and great conversations.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 transition-all"
            >
              <div className="flex items-center gap-3 mb-4 text-cyan-400">
                {link.icon}
                <h3 className="text-lg font-semibold text-white">{link.label}</h3>
              </div>
              <p className="text-sm text-gray-400 break-all">{link.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
