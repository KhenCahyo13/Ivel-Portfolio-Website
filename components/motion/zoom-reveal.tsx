'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from 'cn';

interface ZoomRevealProps {
    children: ReactNode;
    className?: string;
    /** Scale the content starts from before settling at 1. */
    from?: number;
    duration?: number;
}

/** Clips its content and slowly zooms it out to rest, like a cover reveal. */
export const ZoomReveal = ({
    children,
    className,
    from = 1.15,
    duration = 1.4,
}: ZoomRevealProps) => (
    <div className={cn('overflow-hidden', className)}>
        <motion.div
            initial={{ scale: from }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    </div>
);
