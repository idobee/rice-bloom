'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/providers/LanguageProvider'

function SteamParticles({ count = 60 }) {
    const mesh = useRef<THREE.InstancedMesh>(null!)
    const dummy = useMemo(() => new THREE.Object3D(), [])

    const particles = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            x: (Math.random() - 0.5) * 4,
            y: Math.random() * 2 - 2,
            z: (Math.random() - 0.5) * 2,
            vx: (Math.random() - 0.5) * 0.01,
            vy: Math.random() * 0.02 + 0.01,
            scale: Math.random() * 1 + 0.5,
            life: Math.random() * 100,
            maxLife: 100
        }))
    }, [count])

    useFrame(() => {
        if (!mesh.current) return
        particles.forEach((p, i) => {
            p.y += p.vy
            p.x += p.vx + Math.sin(p.y * 2) * 0.002
            p.life -= 0.5
            p.scale += 0.005

            // Reset
            if (p.life <= 0 || p.y > 5) {
                p.y = -2
                p.life = Math.random() * 50 + 50
                p.scale = Math.random() * 0.5 + 0.5
                p.x = (Math.random() - 0.5) * 2
            }

            dummy.position.set(p.x, p.y, p.z)
            dummy.scale.setScalar(p.scale)
            dummy.rotation.z += 0.002
            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            {/* Circle geometry for soft particles */}
            <circleGeometry args={[0.5, 16]} />
            <meshBasicMaterial
                color="#ffffff"
                transparent
                opacity={0.08}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
            />
        </instancedMesh>
    )
}

export function Essence() {
    const { t } = useLanguage()

    return (
        <section id="essence" className="relative h-screen w-full bg-gradient-to-b from-brand-black to-[#111] overflow-hidden flex items-center justify-center">

            {/* Background Steam Effect */}
            <div className="absolute inset-0 z-0 opacity-60">
                <Canvas camera={{ position: [0, 0, 6] }}>
                    <SteamParticles count={80} />
                </Canvas>
            </div>

            <div className="relative z-10 text-center px-4 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="font-sans text-brand-gold text-sm tracking-[0.4em] mb-4 uppercase">
                        {t.essence.eyebrow}
                    </p>
                    <h2 className="text-5xl md:text-7xl text-brand-white font-serif mb-8 leading-tight">
                        {t.essence.title} <br /><span className="italic opacity-80">{t.essence.titleHighlight}</span>
                    </h2>
                    <p className="text-brand-white/60 font-light text-lg tracking-wide leading-relaxed whitespace-pre-wrap">
                        {t.essence.desc}
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
