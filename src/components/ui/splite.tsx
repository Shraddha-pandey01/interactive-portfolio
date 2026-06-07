'use client'

import React, { Suspense, useState, useEffect, useRef, useCallback } from 'react'
import { motion, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  // Spring animations for mouse tracking
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 }
  const mouseX = useSpring(0, springConfig)
  const mouseY = useSpring(0, springConfig)

  // Track parent dimensions for calculations
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (!containerRef.current) return
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        })
      }
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Parallax / 3D rotation transforms
  // Rotate slightly: rotateX ±5deg, rotateY ±8deg
  const rotateX = useTransform(mouseY, [0, dimensions.height || 500], [5, -5])
  const rotateY = useTransform(mouseX, [0, dimensions.width || 500], [-8, 8])
  
  // Parallax offsets (2D translate): ±10px
  const translateX = useTransform(mouseX, [0, dimensions.width || 500], [-10, 10])
  const translateY = useTransform(mouseY, [0, dimensions.height || 500], [-10, 10])

  // Mouse move handler
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReducedMotion || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }, [mouseX, mouseY, prefersReducedMotion])

  // Reset coordinates on leave
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    mouseX.set((dimensions.width || 500) / 2)
    mouseY.set((dimensions.height || 500) / 2)
  }, [mouseX, mouseY, dimensions])

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  // Trigger natural blinking loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 150) // Blink duration 150ms
    }, 3800) // Blink every 3.8 seconds

    return () => clearInterval(blinkInterval)
  }, [])

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing",
        className
      )}
      style={{ perspective: 1000 }}
    >
      {/* Subtle pink ambient glow behind the character */}
      <div className="absolute w-64 h-64 rounded-full bg-pink-500/15 blur-3xl left-[35%] top-[25%] -z-10 pointer-events-none" />

      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          x: prefersReducedMotion ? 0 : translateX,
          y: prefersReducedMotion ? 0 : translateY,
          transformStyle: 'preserve-3d',
        }}
        animate={prefersReducedMotion ? {} : {
          y: [-6, 6, -6], // Floating cloud
        }}
        transition={{
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
        className="relative aspect-[1024/682] w-full max-w-[440px] flex items-center justify-center z-10 select-none"
      >
        {/* Breathing layer */}
        <motion.div
          animate={prefersReducedMotion ? {} : {
            scaleY: [1, 1.018, 1], // Breathing scale
            scaleX: [1, 1.006, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-full h-full"
        >
          {/* Main transparent cloud girl character */}
          <img
            src="/girl-on-cloud.png"
            alt="Interactive Mascot - Girl on Cloud"
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_10px_20px_rgba(244,143,177,0.15)]"
          />

          {/* Eyelids Blink Simulation (placed relative to eye positions: Left eye ~60.3%, Right eye ~63.6%) */}
          {isBlinking && (
            <>
              {/* Left Eyelid */}
              <div 
                className="absolute bg-zinc-950 rounded-full h-[2.5px] w-[3%] z-20 pointer-events-none" 
                style={{ left: '60.3%', top: '35.0%', transform: 'rotate(-4deg)' }}
              />
              {/* Right Eyelid */}
              <div 
                className="absolute bg-zinc-950 rounded-full h-[2.5px] w-[3%] z-20 pointer-events-none" 
                style={{ left: '63.6%', top: '35.4%', transform: 'rotate(-4deg)' }}
              />
            </>
          )}

          {/* Laptop Screen Glow effect casting back */}
          <motion.div 
            className="absolute rounded-full bg-pink-400/25 blur-md pointer-events-none z-20"
            style={{ left: '65%', top: '48%', width: '12%', height: '12%' }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
