import React from 'react';
import { motion } from 'framer-motion';

const AuthBackground = () => {
    return (
        <div className="fixed inset-0 z-[-1] bg-[#020202] overflow-hidden pointer-events-none">
            {/* 1. Deep Ambient Nebulas - Higher Saturation */}
            <motion.div
                animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.15, 0.25, 0.15],
                    rotate: [0, 45, 0]
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-[10%] -left-[10%] w-[100%] h-[100%] bg-indigo-600 rounded-full blur-[180px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.1, 0.2, 0.1],
                    rotate: [0, -40, 0]
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -bottom-[20%] -right-[15%] w-[90%] h-[90%] bg-blue-500 rounded-full blur-[180px]"
            />

            {/* 2. Cyberpunk Grid (Perspective) */}
            <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(99, 102, 241, 0.3) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    maskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(-50px) scale(2)',
                    transformOrigin: 'top center'
                }}
            >
                <motion.div
                    animate={{ translateY: [0, 60] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
                            linear-gradient(to bottom, rgba(99, 102, 241, 0.4) 1px, transparent 1px)
                        `,
                        backgroundSize: '100% 60px',
                    }}
                />
            </div>

            {/* 3. Floating Data Particles */}
            <div className="absolute inset-0">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            opacity: 0,
                            x: Math.random() * 100 + "%",
                            y: Math.random() * 100 + "%",
                            scale: Math.random() * 0.5 + 0.5
                        }}
                        animate={{
                            opacity: [0, 0.3, 0],
                            y: ["0%", "-20%"],
                            filter: ["blur(0px)", "blur(2px)"]
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            delay: Math.random() * 10
                        }}
                        className="absolute w-1 h-1 bg-indigo-400 rounded-full shadow-[0_0_8px_#818cf8]"
                    />
                ))}
            </div>

            {/* 4. Scanning Horizon Line */}
            <motion.div
                animate={{ top: ["-10%", "110%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            />

            {/* 5. Noise Grain for Texture */}
            <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />
        </div>
    );
};

export default AuthBackground;
