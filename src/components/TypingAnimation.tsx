"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function TypingAnimation({ roles }: { roles: string[] }) {
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const cursorVariants = {
    blink: {
      opacity: [1, 1, 0, 0],
      transition: { duration: 0.8, repeat: Infinity },
    },
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentRole.length) {
            setDisplayedText(currentRole.slice(0, displayedText.length + 1));
          } else {
            const timer = setTimeout(() => setIsDeleting(true), 2000);
            return () => clearTimeout(timer);
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, -1));
          } else {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
            setIsDeleting(false);
          }
        }
      },
      isDeleting ? 50 : 100,
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex, roles, isMounted]);

  return (
    <div className="text-3xl md:text-5xl font-bold font-playfair min-h-16">
      <span className="text-gradient">{displayedText}</span>
      {isMounted && (
        <motion.span
          className="ml-1 inline-block w-1 h-9 md:h-12 bg-blue-400"
          variants={cursorVariants}
          animate="blink"
        />
      )}
    </div>
  );
}
