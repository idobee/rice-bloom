'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { Environment } from '@react-three/drei'

function RiceGrains({ count = 800 }) {
    const mesh = useRef<THREE.InstancedMesh>(null!)
    const dummy = useMemo(() => new THREE.Object3D(), [])

    // Random data for each grain
    const particles = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            x: (Math.random() - 0.5) * 25,
            y: Math.random() * 20 + 5,
            z: (Math.random() - 0.5) * 15,
            velocity: Math.random() * 0.05 + 0.02,
            rotationSpeedX: Math.random() * 0.02,
            rotationSpeedY: Math.random() * 0.02,
            rotationX: Math.random() * Math.PI,
            rotationY: Math.random() * Math.PI,
            scale: Math.random() * 0.4 + 0.6
        }))
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return

        // Mouse repelling logic (optional, simplified)
        const time = state.clock.getElapsedTime()

        particles.forEach((particle, i) => {
            // Fall down
            particle.y -= particle.velocity

            // Update rotation state
            particle.rotationX += particle.rotationSpeedX
            particle.rotationY += particle.rotationSpeedY

            // Reset if below view
            if (particle.y < -12) {
                particle.y = 12
                particle.x = (Math.random() - 0.5) * 25
            }

            dummy.position.set(particle.x, particle.y, particle.z)
            dummy.rotation.set(particle.rotationX, particle.rotationY, 0)
            dummy.scale.setScalar(particle.scale)

            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            {/* Rice grain shape approximated by Capsule */}
            <capsuleGeometry args={[0.08, 0.25, 4, 8]} />
            <meshStandardMaterial
                color="#F5F5F7"
                roughness={0.2}
                metalness={0.1}
                emissive="#ffffff"
                emissiveIntensity={0.1}
            />
        </instancedMesh>
    )
}



export function Purity() {
    const { t } = useLanguage()

    return (
        <section id="purity" className="relative h-screen w-full bg-brand-black overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
                    <pointLight position={[-10, -5, 5]} intensity={0.5} color="#D4AF37" />
                    <RiceGrains count={1200} />
                    <Environment preset="studio" />
                </Canvas>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center pointer-events-none">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="font-serif text-5xl md:text-7xl text-brand-white drop-shadow-xl"
                >
                    {t.purity.title}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="mt-6 text-brand-white/70 max-w-lg font-light tracking-wide text-lg whitespace-pre-wrap"
                >
                    {t.purity.desc}
                </motion.p>
            </div>
        </section>
    )
}
