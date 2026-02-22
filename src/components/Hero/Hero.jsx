import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { Link } from 'react-scroll';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import TechnicalCube from '../3D/TechnicalCube';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            {/* Animated greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="text-lg md:text-xl text-cyan-400 font-medium neon-glow">
                👋 Hello, I'm
              </span>
            </motion.div>

            {/* Name with gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-4 gradient-text-cyber"
            >
              Aman Jadon
            </motion.h1>

            {/* Title/Role */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-300 mb-6"
            >
              <span className="text-blue-400">Backend Developer</span> &{' '}
              <span className="text-cyan-400">DevOps Enthusiast</span>
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              Building scalable, user-facing products using JavaScript (React), Node.js, and backend services.
              Skilled in REST APIs, authentication workflows, relational & NoSQL databases, and AWS deployments.
              Interested in AI/ML applications and collaborative product development.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
            >
              <Link to="projects" smooth={true} duration={500}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-medium hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg neon-border">
        
                  View My Work
                </motion.button>
              </Link>

              <Link to="contact" smooth={true} duration={500}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-blue-500 text-blue-400 rounded-full font-medium hover:bg-blue-500/10 transition-all glass-effect">
    
                  Get In Touch
                </motion.button>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex justify-center lg:justify-start space-x-6"
            >
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://github.com/JadonAman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors">
        
                <FaGithub size={28} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://www.linkedin.com/in/jadonaman/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <FaLinkedin size={28} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="https://leetcode.com/amanjadon01"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-sky-400 transition-colors"
              >
                <SiLeetcode size={28} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right: 3D Technical Cube */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block h-[500px] relative"
          >
            <div className="absolute inset-0 bg-gradient-radial from-blue-500/20 to-transparent blur-3xl"></div>
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
              <Suspense fallback={null}>
                <TechnicalCube />
                <OrbitControls enableZoom={false} enablePan={false} />
              </Suspense>
            </Canvas>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
              <p className="text-sm text-cyan-400 animate-pulse">Click and drag to interact</p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <Link to="about" smooth={true} duration={500} className="cursor-pointer inline-block">
            <HiArrowDown size={32} className="text-cyan-400" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
