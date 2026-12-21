'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from 'cn';

interface RevealProps {
    children: ReactNode;
    /** Seconds to wait before the animation starts. */
    delay?: number;
    /** Distance in px the element travels up while fading in. */
    y?: number;
    /** Horizontal distance in px the element travels while fading in. */
    x?: number;
    /** Scale the element starts from. */
    scale?: number;
    className?: string;
}

/**
 * Fades and slides its children in the first time they scroll into view.
 * Movement is dropped automatically when the user prefers reduced motion
 * (see `MotionProvider`).
 */
export const Reveal = ({
    children,
    delay = 0,
    y = 16,
    x = 0,
    scale = 1,
    className,
}: RevealProps) => (
    <motion.div
        className={cn('flex flex-col *:grow', className)}
        initial={{ opacity: 0, y, x, scale }}
        whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
        {children}
    </motion.div>
);
