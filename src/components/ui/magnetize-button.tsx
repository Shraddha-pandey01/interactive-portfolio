"use client" 

import * as React from "react"
import { cn } from "@/lib/utils";
import { motion, useAnimation } from "framer-motion";
import { Magnet } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

export interface MagnetizeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    particleCount?: number;
    attractRadius?: number;
}

interface Particle {
    id: number;
    x: number;
    y: number;
}

function MagnetizeButton({
    children,
    className,
    particleCount = 12,
    attractRadius = 50,
    ...props
}: MagnetizeButtonProps) {
    const [isAttracting, setIsAttracting] = useState(false);
    
    // Fix initial render crash by initializing particles state immediately
    const [particles, setParticles] = useState<Particle[]>(() => 
        Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            x: Math.random() * 360 - 180,
            y: Math.random() * 360 - 180,
        }))
    );
    const particlesControl = useAnimation();

    useEffect(() => {
        const newParticles = Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            x: Math.random() * 360 - 180,
            y: Math.random() * 360 - 180,
        }));
        setParticles(newParticles);
    }, [particleCount]);

    const handleInteractionStart = useCallback(async () => {
        setIsAttracting(true);
        await particlesControl.start({
            x: 0,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 50,
                damping: 10,
            },
        });
    }, [particlesControl]);

    const handleInteractionEnd = useCallback(async () => {
        setIsAttracting(false);
        // Ensure particles exist before triggering animation callbacks
        if (particles.length === 0) return;
        await particlesControl.start((i) => {
            const particle = particles[i] || { x: 0, y: 0 };
            return {
                x: particle.x,
                y: particle.y,
                transition: {
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                },
            };
        });
    }, [particlesControl, particles]);

    return (
        <Button
            className={cn(
                "min-w-40 relative touch-none overflow-visible",
                "bg-cyan-primary text-bg-base hover:bg-cyan-primary/90",
                "border border-cyan-primary/30",
                "transition-all duration-300",
                className
            )}
            onMouseEnter={handleInteractionStart}
            onMouseLeave={handleInteractionEnd}
            onTouchStart={handleInteractionStart}
            onTouchEnd={handleInteractionEnd}
            {...props}
        >
            {particles.map((particle, index) => (
                <motion.div
                    key={particle.id}
                    custom={index}
                    initial={{ x: particle.x, y: particle.y }}
                    animate={particlesControl}
                    className={cn(
                        "absolute w-1.5 h-1.5 rounded-full pointer-events-none z-0",
                        "bg-cyan-primary/70",
                        "transition-opacity duration-300",
                        isAttracting ? "opacity-100" : "opacity-30"
                    )}
                />
            ))}
            <span className="relative z-10 w-full flex items-center justify-center gap-2">
                <Magnet
                    className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        isAttracting && "scale-110 rotate-12"
                    )}
                />
                {children || (isAttracting ? "Attracting" : "Hover me")}
            </span>
        </Button>
    );
}

export { MagnetizeButton }
