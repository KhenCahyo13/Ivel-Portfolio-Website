'use client';

import { useEffect, useRef } from 'react';
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useTransform,
} from 'motion/react';

interface CountUpProps {
    value: number;
    prefix?: string;
    suffix?: string;
    /** Seconds the count takes. */
    duration?: number;
    /** Seconds to wait before counting. */
    delay?: number;
    className?: string;
}

/** Counts from 0 up to `value` the first time it scrolls into view. */
export const CountUp = ({
    value,
    prefix = '',
    suffix = '',
    duration = 1.4,
    delay = 0,
    className,
}: CountUpProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
    const count = useMotionValue(0);
    const text = useTransform(
        count,
        (latest) => `${prefix}${Math.round(latest)}${suffix}`
    );

    useEffect(() => {
        if (!inView) return;
        const controls = animate(count, value, {
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1],
        });
        return () => controls.stop();
    }, [inView, count, value, duration, delay]);

    return (
        <span ref={ref} className={className}>
            <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
            <motion.span aria-hidden>{text}</motion.span>
        </span>
    );
};
