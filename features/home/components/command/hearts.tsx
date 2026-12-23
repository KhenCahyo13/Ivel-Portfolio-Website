import { createPortal } from 'react-dom';
import { IconHeartFilled } from '@tabler/icons-react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from 'cn';

const colors = [
    'text-primary',
    'text-pink-500',
    'text-rose-400',
    'text-red-500',
];

// Stable "random" number from 0 to 1, so rendering stays pure.
const spread = (index: number, seed: number) => {
    const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
    return value - Math.floor(value);
};

const hearts = Array.from({ length: 36 }, (_, index) => ({
    left: spread(index + 1, 0.618034) * 96,
    top: 10 + spread(index + 1, 0.754878) * 85,
    size: 16 + spread(index + 1, 0.569841) * 32,
    delay: spread(index + 1, 0.362) * 0.7,
    rise: 90 + spread(index + 1, 0.438) * 160,
    tilt: spread(index + 1, 0.877) * 60 - 30,
    color: colors[index % colors.length],
}));

/** Hearts that pop up all over the screen and float away, once per mount. */
export const Hearts = () => {
    if (useReducedMotion()) return null;

    return createPortal(
        <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-70 overflow-hidden"
        >
            {hearts.map((heart, index) => (
                <motion.span
                    key={index}
                    className={cn('absolute', heart.color)}
                    style={{ left: `${heart.left}%`, top: `${heart.top}%` }}
                    initial={{ opacity: 0, scale: 0, y: 0, rotate: 0 }}
                    animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.2, 1, 0.8],
                        y: -heart.rise,
                        rotate: heart.tilt,
                    }}
                    transition={{
                        duration: 1.8,
                        delay: heart.delay,
                        ease: 'easeOut',
                    }}
                >
                    <IconHeartFilled
                        style={{ width: heart.size, height: heart.size }}
                    />
                </motion.span>
            ))}
        </div>,
        document.body
    );
};
