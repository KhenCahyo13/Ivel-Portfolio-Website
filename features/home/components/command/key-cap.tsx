'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from 'cn';

interface KeyCapProps {
    children: ReactNode;
    className?: string;
    /** Seconds before the first press, so the keys tap one after another. */
    delay?: number;
}

/** A keyboard key that drops in, then taps itself now and then. */
export const KeyCap = ({ children, className, delay = 0 }: KeyCapProps) => (
    <motion.kbd
        className={cn(className)}
        initial={{ opacity: 0, y: -32, scale: 0.9 }}
        whileInView={{
            opacity: 1,
            y: [-32, 0, 3, 0],
            scale: [0.9, 1, 0.94, 1],
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: 'easeOut' }}
        whileTap={{ y: 3, scale: 0.94 }}
    >
        {children}
    </motion.kbd>
);
