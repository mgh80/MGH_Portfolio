"use client"

import { motion } from "framer-motion"

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative flex items-center justify-center">
        
        {/* Multiple orbital rings - Iron Man reactor style */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-cyan-400/30"
            style={{
              width: `${300 + i * 80}px`,
              height: `${300 + i * 80}px`,
            }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{ 
              opacity: [0, 0.6, 0.6],
              scale: 1,
              rotate: 360 
            }}
            transition={{ 
              opacity: { delay: 0.5 + i * 0.2, duration: 0.8 },
              scale: { delay: 0.5 + i * 0.2, duration: 0.8 },
              rotate: { 
                delay: 1.5,
                duration: 10 - i * 2, 
                repeat: Infinity, 
                ease: "linear" 
              }
            }}
          >
            {/* Glowing particle on ring */}
            <motion.div
              className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 bg-cyan-400 rounded-full"
              style={{
                boxShadow: '0 0 20px 4px rgba(34, 211, 238, 0.8), 0 0 40px 8px rgba(34, 211, 238, 0.4)'
              }}
            />
          </motion.div>
        ))}

        {/* Central core glow */}
        <motion.div
          className="absolute w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            delay: 1,
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Text content - centered */}
        <div className="relative z-10 flex items-center justify-center text-3xl md:text-5xl tracking-tight">
          
          {/* < symbol - starts at center, moves left */}
          <motion.span
            className="text-cyan-400 font-mono"
            initial={{ x: 0, opacity: 1 }}
            animate={{ x: -140, opacity: 1 }}
            transition={{ 
              delay: 0.8, 
              duration: 1.4,
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
            {"<"}
          </motion.span>

          {/* Name - appears in center after symbols separate */}
          <motion.span
            className="whitespace-nowrap text-white font-bold mx-6"
            style={{ 
              fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
              fontWeight: 700,
              letterSpacing: '-0.02em',
              textShadow: '0 0 30px rgba(255, 255, 255, 0.5), 0 0 60px rgba(34, 211, 238, 0.3)'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: 2.2, 
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            Mauricio García
          </motion.span>

          {/* /> symbols - starts at center, moves right */}
          <motion.span
            className="text-cyan-400 font-mono"
            initial={{ x: 0, opacity: 1 }}
            animate={{ x: 140, opacity: 1 }}
            transition={{ 
              delay: 0.8, 
              duration: 1.4,
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
            {"/>"}
          </motion.span>

        </div>

        {/* Energy pulses */}
        <motion.div
          className="absolute w-40 h-40 border-2 border-cyan-400/40 rounded-full"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ 
            delay: 2,
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />

      </div>
    </motion.div>
  )
}

export { Loader }