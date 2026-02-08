'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '@/components/providers/LanguageProvider'

const FRAME_COUNT = 130
const DIGITS = 3
const IMG_PREFIX = '/images/sequence/ffout'
const IMG_SUFFIX = '.gif'

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [images, setImages] = useState<HTMLImageElement[]>([])
    const [loadedCount, setLoadedCount] = useState(0)
    const { t } = useLanguage()

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const currentFrame = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT])

    // Preload images
    useEffect(() => {
        const imgs: HTMLImageElement[] = []
        let loaded = 0

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image()
            const indexStr = i.toString().padStart(DIGITS, '0')
            img.src = `${IMG_PREFIX}${indexStr}${IMG_SUFFIX}`
            img.onload = () => {
                loaded++
                setLoadedCount(prev => prev + 1)
            }
            imgs.push(img)
        }
        setImages(imgs)
    }, [])

    // Draw frame
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const render = () => {
            // Get current frame index (1-based)
            let frameIndex = Math.floor(currentFrame.get())
            if (frameIndex < 1) frameIndex = 1
            if (frameIndex > FRAME_COUNT) frameIndex = FRAME_COUNT

            const img = images[frameIndex - 1]
            if (img && img.complete) {
                // Draw image covering canvas (object-fit: cover)
                const hRatio = canvas.width / img.width
                const vRatio = canvas.height / img.height
                const ratio = Math.max(hRatio, vRatio)
                const centerShift_x = (canvas.width - img.width * ratio) / 2
                const centerShift_y = (canvas.height - img.height * ratio) / 2

                ctx.clearRect(0, 0, canvas.width, canvas.height)
                ctx.drawImage(img, 0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio)
            }
        }

        // Subscribe to scroll changes to re-render
        const unsubscribe = currentFrame.on('change', render)

        // Initial render
        render()

        // Handle resize
        const handleResize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            render()
        }
        window.addEventListener('resize', handleResize)
        handleResize()

        return () => {
            unsubscribe()
            window.removeEventListener('resize', handleResize)
        }
    }, [images, currentFrame])

    // Text Animations
    const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0])
    const textScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.8])
    const subTextY = useTransform(scrollYProgress, [0, 0.2], [0, -50])

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-black" id="origin">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover opacity-80" />

                {/* Loading Indicator for Hero specifically if global preloader is gone */}
                {loadedCount < FRAME_COUNT && loadedCount > 0 && (
                    <div className="absolute bottom-10 right-10 text-brand-gold font-mono text-xs">
                        Loading Sequence: {Math.round((loadedCount / FRAME_COUNT) * 100)}%
                    </div>
                )}

                <motion.div
                    style={{ opacity: textOpacity, scale: textScale }}
                    className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                        className="font-serif text-5xl md:text-8xl lg:text-9xl tracking-tight text-brand-white drop-shadow-2xl"
                    >
                        {t.hero.title}
                    </motion.h1>

                    <motion.div
                        style={{ y: subTextY }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="mt-6 flex flex-col gap-2 font-sans text-sm md:text-base tracking-[0.3em] font-light text-brand-white/70 uppercase"
                    >
                        <span>{t.hero.subtitle1}</span>
                        <span className="w-8 h-[1px] bg-brand-gold self-center my-2" />
                        <span>{t.hero.subtitle2}</span>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: textOpacity }}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-widest"
                >
                    {t.hero.scroll}
                </motion.div>
            </div>
        </section>
    )
}
