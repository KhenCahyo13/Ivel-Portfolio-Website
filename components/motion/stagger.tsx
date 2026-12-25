'use client';

import type { ReactNode } from 'react';
import {
    motion,
    type TargetAndTransition,
    type Transition,
} from 'motion/react';

const tags = {
    div: motion.div,
    ul: motion.ul,
    ol: motion.ol,
    li: motion.li,
    span: motion.span,
} as const;

type Tag = keyof typeof tags;

// No bottom margin: items at the very end of a page could never pass it.
const viewport = { once: true } as const;
const ease = [0.22, 1, 0.36, 1] as const;

interface StaggerProps {
    as?: Tag;
    children: ReactNode;
    className?: string;
    'aria-label'?: string;
    /** Seconds before the first child starts. */
    delay?: number;
    /** Seconds between each child. */
    gap?: number;
}

/** Container that reveals its `StaggerItem` descendants one after another. */
export const Stagger = ({
    as = 'div',
    children,
    className,
    'aria-label': ariaLabel,
    delay = 0,
    gap = 0.08,
}: StaggerProps) => {
    const Comp = tags[as] as typeof motion.div;

    return (
        <Comp
            className={className}
            aria-label={ariaLabel}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            variants={{
                hidden: {},
                show: {
                    transition: { delayChildren: delay, staggerChildren: gap },
                },
            }}
        >
            {children}
        </Comp>
    );
};

interface StaggerItemProps {
    as?: Tag;
    children: ReactNode;
    className?: string;
    /** Overrides for the hidden (start) state, e.g. `{ x: -24 }`. */
    hidden?: TargetAndTransition;
    /** Overrides for the visible (end) state, e.g. `{ rotate: -4 }`. */
    show?: TargetAndTransition;
    /** Animation while the pointer is over the item. */
    hover?: TargetAndTransition;
    transition?: Transition;
}

export const StaggerItem = ({
    as = 'div',
    children,
    className,
    hidden,
    show,
    hover,
    transition,
}: StaggerItemProps) => {
    const Comp = tags[as] as typeof motion.div;

    return (
        <Comp
            className={className}
            whileHover={hover}
            variants={{
                hidden: {
                    opacity: 0,
                    y: 16,
                    x: 0,
                    rotate: 0,
                    scale: 1,
                    ...hidden,
                },
                show: {
                    opacity: 1,
                    y: 0,
                    x: 0,
                    rotate: 0,
                    scale: 1,
                    transition: transition ?? { duration: 0.5, ease },
                    ...show,
                },
            }}
        >
            {children}
        </Comp>
    );
};
