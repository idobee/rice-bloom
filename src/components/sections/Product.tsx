'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, Float, ContactShadows, PresentationControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import * as THREE from 'three'
import { useLanguage } from '@/components/providers/LanguageProvider'

function ChipModel() {
    // Simple representation of a golden chip
    const ref = useRef<THREE.Mesh>(null!)

    return (
        <Float
            speed={2}
            rotationIntensity={1.5}
            floatIntensity={2}
            floatingRange={[-0.2, 0.2]}
        >
            <group rotation={[Math.PI / 8, 0, 0]}>
                <mesh ref={ref} receiveShadow castShadow>
                    {/* Cylinder as a chip */}
                    <cylinderGeometry args={[2.5, 2.5, 0.15, 64]} />
                    <meshStandardMaterial
                        color="#D4AF37"
                        roughness={0.25}
                        metalness={0.95}
                        normalScale={new THREE.Vector2(1, 1)}
                    />
                </mesh>

                {/* Adds texture/noise to look like rice chip surface roughly */}
                <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                    <ringGeometry args={[0, 2.4, 64]} />
                    <meshStandardMaterial
                        color="#F0E68C"
                        roughness={0.8}
                        transparent
                        opacity={0.3}
                        depthWrite={false}
                    />
                </mesh>
            </group>
        </Float>
    )
}



export function Product() {
    const { t } = useLanguage()

    return (
        <section id="transformation" className="h-screen w-full bg-brand-black relative flex flex-col md:flex-row items-center justify-center overflow-hidden">

            {/* 3D Scene */}
            <div className="w-full h-[60vh] md:h-full md:w-1/2 relative order-1 md:order-2">
                <Canvas shadows camera={{ position: [0, 0, 8], fov: 40 }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={2048} castShadow />
                    <Environment preset="city" />

                    <PresentationControls
                        global
                        snap={true}
                        rotation={[0, 0.3, 0]}
                        polar={[-Math.PI / 3, Math.PI / 3]}
                        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
                    >
                        <ChipModel />
                    </PresentationControls>

                    <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                </Canvas>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:hidden text-white/40 text-xs tracking-widest pointer-events-none">
                    DRAG TO ROTATE
                </div>
            </div>

            {/* Text Content */}
            <div className="w-full md:w-1/2 px-8 md:px-20 z-10 text-center md:text-left order-2 md:order-1 flex flex-col items-center md:items-start">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-brand-white mb-6">
                        {t.product.title}
                    </h2>
                    <div className="w-12 h-[2px] bg-brand-gold mb-6 md:ml-1" />
                    <p className="text-brand-white/70 font-light text-lg leading-relaxed max-w-md whitespace-pre-wrap">
                        {t.product.desc}
                    </p>

                    <div className="mt-10 flex gap-4 text-xs tracking-widest text-brand-gold font-mono">
                        <span className="border border-brand-gold/30 px-3 py-1 rounded-full">{t.product.specs.weight}</span>
                        <span className="border border-brand-gold/30 px-3 py-1 rounded-full">{t.product.specs.cal}</span>
                        <span className="border border-brand-gold/30 px-3 py-1 rounded-full">{t.product.specs.ing}</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
