'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from 'cn';

interface KeyCapProps {
    children: ReactNode;
    className?: string;
    pressed: boolean;
    /** Seconds before the key drops in, so the keys land one after another. */
    delay?: number;
}

/** A keyboard key that drops in, sinks while `pressed` and glows. */
export const KeyCap = ({
    children,
    className,
    pressed,
    delay = 0,
}: KeyCapProps) => (
    <motion.kbd
        className="block"
        initial={{ opacity: 0, y: -32, scale: 0.9 }}
        whileInView={{
            opacity: 1,
            y: [-32, 0, 3, 0],
            scale: [0.9, 1, 0.94, 1],
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
        <motion.span
            className={cn(
                'relative flex size-20 items-center justify-center rounded-2xl bg-background font-apple ring-1 ring-muted transition-[box-shadow,color]',
                pressed ? 'text-primary shadow-sm' : 'shadow-lg',
                className
            )}
            animate={{ y: pressed ? 5 : 0, scale: pressed ? 0.94 : 1 }}
            transition={{ type: 'spring', stiffness: 600, damping: 30 }}
        >
            <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl ring-4 ring-primary/50"
                initial={false}
                animate={
                    pressed
                        ? { opacity: [0, 1, 0], scale: [1, 1.3] }
                        : { opacity: 0 }
                }
                transition={{ duration: 0.45, ease: 'easeOut' }}
            />
            {children}
        </motion.span>
    </motion.kbd>
);
