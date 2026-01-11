"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function Hero() {
  const roles = ["Web Developer", "Mobile Developer"]
  const [currentRole, setCurrentRole] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = roles[currentRole]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayedText.length < currentText.length) {
          setDisplayedText(currentText.slice(0, displayedText.length + 1))
        } else {
          // Wait before deleting
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        // Deleting
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, currentRole, roles])

  return (
    <section className="relative min-h-screen flex items-center justify-between px-6 md:px-12 lg:px-20 pt-20 bg-black overflow-hidden">
      
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black opacity-90" />
      
      {/* Orbital rings background - similar to loader */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-cyan-400/20"
            style={{
              width: `${400 + i * 150}px`,
              height: `${400 + i * 150}px`,
            }}
            animate={{ 
              rotate: 360 
            }}
            transition={{ 
              duration: 30 - i * 5, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            <motion.div
              className="absolute top-0 left-1/2 w-2 h-2 -ml-1 -mt-1 bg-cyan-400/50 rounded-full"
              style={{
                boxShadow: '0 0 10px 2px rgba(34, 211, 238, 0.4)'
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Left Content */}
      <div className="relative z-10 max-w-2xl w-full lg:w-1/2">
        
        {/* Portfolio label with dot */}
        <motion.div
          className="flex items-center gap-2 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">Portfolio</span>
        </motion.div>

        {/* Main heading with gradient */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Mauricio García
        </motion.h1>

        {/* Subtitle with cyan accent and typing effect */}
        <motion.div
          className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-300 mb-8 flex flex-wrap items-center gap-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span>I'm a</span>
          <span className="relative min-w-[280px] md:min-w-[350px]">
            <span className="text-cyan-400 font-bold">
              {displayedText}
              <motion.span
                className="inline-block w-0.5 h-8 md:h-10 bg-cyan-400 ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </span>
            <motion.div
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              style={{ width: `${displayedText.length * 0.6}em` }}
            />
          </span>
        </motion.div>

        {/* Description with better spacing */}
        <motion.p
          className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          I'm a web developer with extensive experience in modern technologies. 
          My expertise is to create and design websites, frontend development, backend solutions, and many more...
        </motion.p>

        {/* Social icons with better styling */}
        <motion.div
          className="flex gap-4 mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          {[
            { Icon: Github, href: "#", label: "GitHub" },
            { Icon: Linkedin, href: "#", label: "LinkedIn" },
            { Icon: Mail, href: "#", label: "Email" },
            { Icon: Twitter, href: "#", label: "Twitter" }
          ].map(({ Icon, href, label }, i) => (
            <motion.a
              key={i}
              href={href}
              aria-label={label}
              className="relative w-12 h-12 rounded-full border-2 border-cyan-400/30 flex items-center justify-center text-cyan-400 hover:text-white group overflow-hidden transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Hover background */}
              <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 border-2 border-cyan-400 opacity-0 group-hover:opacity-100 rounded-full transition-opacity duration-300" />
              <Icon size={20} className="relative z-10" />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Button with glow effect */}
        <motion.button
          className="relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg overflow-hidden group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Button glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
          <span className="relative z-10">More About Me</span>
          
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
        </motion.button>

      </div>

      {/* Right side - Photo with Arc Reactor Effect */}
      <motion.div
        className="relative hidden lg:flex items-center justify-center w-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        
        {/* Multiple orbital rings - same style as loader */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border-2"
            style={{
              width: `${350 + i * 90}px`,
              height: `${350 + i * 90}px`,
              borderColor: `rgba(34, 211, 238, ${0.25 - i * 0.05})`
            }}
            animate={{ 
              rotate: 360 
            }}
            transition={{ 
              duration: 18 - i * 4, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {/* Glowing particle on orbit */}
            <motion.div
              className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-cyan-400"
              style={{
                boxShadow: '0 0 20px 4px rgba(34, 211, 238, 0.8), 0 0 40px 8px rgba(34, 211, 238, 0.4)'
              }}
            />
          </motion.div>
        ))}

        {/* Photo circle with glow */}
        <motion.div 
          className="relative w-80 h-80 rounded-full overflow-hidden z-10"
          style={{
            border: '4px solid rgba(34, 211, 238, 0.5)',
            boxShadow: `
              0 0 60px 15px rgba(34, 211, 238, 0.4),
              0 0 100px 25px rgba(34, 211, 238, 0.2),
              inset 0 0 60px 10px rgba(34, 211, 238, 0.15)
            `
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          
          {/* Gradient overlay */}
          <motion.div 
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.15) 0%, transparent 50%, rgba(168, 85, 247, 0.15) 100%)'
            }}
            animate={{
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Your photo with Next.js Image */}
          <Image 
            src="/images/mg.png" 
            alt="Mauricio García" 
            fill
            className="object-cover"
            priority
            sizes="320px"
          />
          
        </motion.div>

        {/* Pulsing center glow */}
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.2) 0%, transparent 70%)'
          }}
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

      </motion.div>

      {/* Floating particles in background */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}
      
    </section>
  )
}

export { Hero }