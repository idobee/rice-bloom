'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useLanguage } from '@/components/providers/LanguageProvider'

export function Navbar() {
    const { t, language, toggleLanguage } = useLanguage()

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed w-full top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5 md:px-12 backdrop-blur-xl bg-black/40 border-b border-white/5 supports-[backdrop-filter]:bg-black/20"
        >
            <Link href="/" className="group flex items-center gap-3">
                {/* Simple Brand Mark */}
                <div className="w-2 h-2 rounded-full bg-brand-gold group-hover:shadow-[0_0_10px_rgba(212,175,55,0.8)] transition-all duration-500" />
                <span className="font-serif text-lg tracking-[0.3em] text-white uppercase group-hover:opacity-80 transition-opacity">
                    Rice Bloom
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-10 font-sans text-[10px] tracking-[0.25em] font-medium text-white/60">
                <Link href="#origin" className="hover:text-brand-gold transition-colors duration-300">{t.nav.origin}</Link>
                <Link href="#purity" className="hover:text-brand-gold transition-colors duration-300">{t.nav.purity}</Link>
                <Link href="#essence" className="hover:text-brand-gold transition-colors duration-300">{t.nav.essence}</Link>

                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    className="hover:text-brand-white transition-colors duration-300"
                >
                    {language === 'en' ? 'KO' : 'EN'}
                </button>

                {/* CTA Button */}
                <Link
                    href="https://www.idobe.asia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 border border-white/20 hover:border-brand-gold hover:text-brand-gold rounded-full transition-all duration-300 hover:bg-brand-gold/5"
                >
                    {t.nav.order}
                </Link>
            </div>
        </motion.nav>
    )
}
