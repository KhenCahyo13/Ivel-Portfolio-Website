'use client';

import { motion } from 'motion/react';
import { cn } from 'cn';

interface DrawLineProps {
    className?: string;
    duration?: number;
}

/** A vertical line that draws itself from top to bottom when in view. */
export const DrawLine = ({ className, duration = 1.4 }: DrawLineProps) => (
    <motion.span
        aria-hidden
        className={cn('origin-top', className)}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration, ease: [0.65, 0, 0.35, 1] }}
    />
);
