'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

/** Turns movement animations off for users who prefer reduced motion. */
export const MotionProvider = ({ children }: { children: ReactNode }) => (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
