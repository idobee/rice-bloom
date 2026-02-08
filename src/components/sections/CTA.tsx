'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

import { useLanguage } from '@/components/providers/LanguageProvider'

export function CTA() {
    const { t } = useLanguage()

    return (
        <section id="order" className="h-screen w-full bg-brand-black flex flex-col items-center justify-center relative overflow-hidden">

            {/* Subtle animated background gradient */}
            <motion.div
                animate={{
                    background: [
                        "radial-gradient(circle at 50% 100%, rgba(212, 175, 55, 0.1) 0%, rgba(10, 10, 10, 1) 70%)",
                        "radial-gradient(circle at 50% 100%, rgba(212, 175, 55, 0.2) 0%, rgba(10, 10, 10, 1) 60%)",
                        "radial-gradient(circle at 50% 100%, rgba(212, 175, 55, 0.1) 0%, rgba(10, 10, 10, 1) 70%)"
                    ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 z-0"
            />

            <div className="z-10 text-center px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="text-6xl md:text-8xl lg:text-9xl font-serif text-brand-gold/90 mb-6 drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                        {t.cta.title}
                    </h2>
                    <div className="h-[1px] w-24 bg-brand-white/20 mx-auto my-8" />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-brand-white/60 mb-16 text-sm md:text-lg tracking-[0.3em] font-light uppercase"
                >
                    {t.cta.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                >
                    <Link href="https://www.idobe.asia" target="_blank" rel="noopener noreferrer" className="relative group inline-block">
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold/50 to-amber-600/50 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

                        {/* Simple Button */}
                        <button className="relative px-12 py-5 bg-black rounded-full ring-1 ring-white/10 leading-none flex items-center divide-x divide-gray-600">
                            <span className="flex items-center space-x-5">
                                <span className="pr-6 text-brand-white text-sm tracking-[0.2em] group-hover:text-brand-gold transition duration-200">{t.cta.button}</span>
                            </span>
                            <span className="pl-6 text-brand-gold text-xs font-mono group-hover:text-white transition duration-200">
                                {t.cta.price}
                            </span>
                        </button>
                    </Link>
                </motion.div>
            </div>

            <footer className="absolute bottom-8 w-full text-center text-brand-white/10 text-[10px] font-mono tracking-[0.5em] uppercase">
                {t.cta.footer}
            </footer>
        </section>
    )
}
