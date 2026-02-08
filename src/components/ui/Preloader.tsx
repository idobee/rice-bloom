'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Simulate asset loading or just 2s delay
        const timer = setTimeout(() => setLoading(false), 2200)
        return () => clearTimeout(timer)
    }, [])

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-black pointer-events-none"
                >
                    <div className="relative flex flex-col items-center justify-center">
                        {/* Pulsing Grain Core */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{
                                scale: [0.8, 1.1, 0.8],
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-16 h-24 bg-brand-gold/20 rounded-[50%] blur-sm absolute"
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="relative z-10 flex flex-col items-center space-y-4"
                        >
                            <div className="w-3 h-3 bg-brand-gold rounded-full shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
                            <p className="font-serif text-sm tracking-[0.3em] text-brand-gold/80 uppercase">
                                Rice Bloom
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
