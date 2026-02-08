import { Navbar } from '@/components/ui/Navbar'
import { Preloader } from '@/components/ui/Preloader'
import { Hero } from '@/components/sections/Hero'
import { Purity } from '@/components/sections/Purity'
import { Essence } from '@/components/sections/Essence'
import { Product } from '@/components/sections/Product'
import { CTA } from '@/components/sections/CTA'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-brand-black text-brand-white">
      {/* 00. Awakening Experience */}
      <Preloader />

      {/* Navigation */}
      <Navbar />

      {/* 01. The Origin - Scroll Sequence */}
      <Hero />

      {/* 02. Purity - Physics Falling */}
      <Purity />

      {/* 03. Essence - Steam Simulation */}
      <Essence />

      {/* 04. Transformation - 3D Product */}
      <Product />

      {/* 05. The Order - Call to Action */}
      <CTA />
    </main>
  )
}
