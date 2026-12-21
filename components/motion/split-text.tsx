'use client';

import { Fragment } from 'react';
import { motion } from 'motion/react';

interface SplitTextProps {
    children: string;
    className?: string;
    /** Seconds before the first word appears. */
    delay?: number;
    /** Seconds between each word. */
    stagger?: number;
}

/**
 * Reveals text word by word (rise + un-blur). The full text stays available
 * to screen readers; the animated copy is hidden from them.
 */
export const SplitText = ({
    children,
    className,
    delay = 0,
    stagger = 0.045,
}: SplitTextProps) => {
    const words = children.split(' ');

    return (
        <>
            <span className="sr-only">{children}</span>
            <span aria-hidden className={className}>
                {words.map((word, index) => (
                    <Fragment key={index}>
                        <motion.span
                            className="inline-block"
                            initial={{
                                opacity: 0,
                                y: '0.5em',
                                filter: 'blur(6px)',
                            }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                                delay: delay + index * stagger,
                            }}
                        >
                            {word}
                        </motion.span>
                        {index < words.length - 1 && ' '}
                    </Fragment>
                ))}
            </span>
        </>
    );
};
