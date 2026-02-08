'use client'

import { ReactLenis } from '@studio-freight/react-lenis'
import { ReactNode } from 'react'

export function SmoothScroll({ children }: { children: ReactNode }) {
    // Lenis types are for React 18, suppress mismatch
    // @ts-ignore
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            {/* @ts-ignore */}
            {children}
        </ReactLenis>
    )
}
