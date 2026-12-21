'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { useInView } from 'motion/react';
import { Progress } from '@/components/ui/progress';

interface AnimatedProgressProps extends ComponentProps<typeof Progress> {
    /** Seconds to wait before the bar starts filling. */
    delay?: number;
}

/** A `Progress` that fills from empty once it scrolls into view. */
export const AnimatedProgress = ({
    value = 0,
    delay = 0,
    ...props
}: AnimatedProgressProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const timer = setTimeout(() => setCurrent(value ?? 0), delay * 1000);
        return () => clearTimeout(timer);
    }, [inView, value, delay]);

    return (
        <div ref={ref}>
            <Progress value={current} {...props} />
        </div>
    );
};
