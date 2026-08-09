"use client";

import { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Mesh } from "three";
import { ChevronDown } from "lucide-react";
import { heroContent } from "@/content/hero";

// Dynamic import to avoid hydration issues
const TypingAnimation = dynamic(
  () =>
    import("@/components/TypingAnimation").then((mod) => ({
      default: mod.TypingAnimation,
    })),
  {
    loading: () => (
      <div className="text-3xl md:text-5xl font-bold font-playfair min-h-16">
        <span className="text-gradient">Frontend Developer</span>
      </div>
    ),
    ssr: false,
  },
);

// 3D Background Component
function RotatingGeometry() {
  const meshRef = useRef<Mesh>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.0001;
    meshRef.current.rotation.y += 0.0003;
    meshRef.current.position.x = mouse.x * 0.5;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <icosahedronGeometry args={[2, 4]} />
      <meshPhongMaterial
        color="#3b82f6"
        emissive="#1e40af"
        wireframe
        opacity={0.1}
        transparent
      />
    </mesh>
  );
}

function AnimatedParticles() {
  const particlesRef = useRef<Mesh>(null);

  useFrame(() => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.x += 0.0001;
    particlesRef.current.rotation.y += 0.0002;
  });

  return (
    <mesh ref={particlesRef}>
      <dodecahedronGeometry args={[3, 0]} />
      <meshStandardMaterial
        color="#8b5cf6"
        emissive="#6d28d9"
        wireframe
        opacity={0.05}
        transparent
      />
    </mesh>
  );
}

function AnimatedName() {
  const name = "K GOUTAM";

  return (
    <motion.h1 className="mb-2 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
      {name.split("").map((char, index) =>
        char === " " ? (
          <span
            key={`space-${index}`}
            className="inline-block w-2 sm:w-3 md:w-4"
          />
        ) : (
          <motion.span
            key={`${char}-${index}`}
            className="inline-block text-4xl sm:text-5xl md:text-8xl font-normal tracking-[0.08em] sm:tracking-[0.12em] text-white"
            initial={{ opacity: 0, y: 50, scale: 0.7, rotate: -10 }}
            animate={{
              opacity: 1,
              y: [0, -6, 0],
              scale: [1, 1.03, 1],
              rotate: [0, -2, 0],
            }}
            transition={{
              duration: 1.8,
              delay: index * 0.08,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            whileHover={{
              y: -16,
              scale: 1.15,
              rotate: index % 2 === 0 ? -7 : 7,
              textShadow: "0 0 22px rgba(59, 130, 246, 0.75)",
              transition: { type: "spring", stiffness: 420, damping: 12 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            {char}
          </motion.span>
        ),
      )}
    </motion.h1>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.width / 2) / rect.width,
        y: (e.clientY - rect.height / 2) / rect.height,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-black py-20 sm:py-24 md:min-h-screen md:py-0"
    >
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <RotatingGeometry />
          <AnimatedParticles />
        </Canvas>
      </div>

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 z-1">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome text */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 tracking-widest uppercase"
        >
          {heroContent.welcomeText}
        </motion.p>

        {/* Main heading */}
        <motion.div variants={itemVariants}>
          <AnimatedName />
        </motion.div>
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl text-blue-400 font-semibold mb-6"
        >
          {heroContent.roleLabel}
        </motion.p>

        {/* Typing animation */}
        <motion.div variants={itemVariants} className="h-20 sm:h-24 mb-8">
          <TypingAnimation roles={heroContent.roles} />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed"
        >
          {heroContent.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
        >
          <motion.a
            href={heroContent.primaryHref}
            className="w-full sm:w-auto px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors button-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.a>
          <motion.a
            href={heroContent.secondaryHref}
            className="w-full sm:w-auto px-8 py-3 border border-blue-500 text-blue-400 hover:text-white hover:border-white font-semibold rounded-lg transition-all"
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(59, 130, 246, 0.1)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a
          href="#about"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ChevronDown size={32} />
        </a>
      </motion.div>

      {/* Animated background light effect */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-3xl z-0"
        animate={{
          x: mousePosition.x * 100,
          y: mousePosition.y * 100,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </section>
  );
}
