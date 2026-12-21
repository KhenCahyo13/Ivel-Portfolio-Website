'use client';

import type { ReactNode } from 'react';
import { motion, type TargetAndTransition } from 'motion/react';

interface PopProps {
    children: ReactNode;
    delay?: number;
    /** Start offset (px) before springing into place. */
    y?: number;
    /** Start rotation (deg) before springing into place. */
    rotate?: number;
    /** Scale the element starts from. */
    scale?: number;
    hover?: TargetAndTransition;
    className?: string;
}

/** Springs its children into place when they scroll into view. */
export const Pop = ({
    children,
    delay = 0,
    y = 0,
    rotate = 0,
    scale = 0.5,
    hover,
    className,
}: PopProps) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y, rotate, scale }}
        whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        whileHover={hover}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
    >
        {children}
    </motion.div>
);
