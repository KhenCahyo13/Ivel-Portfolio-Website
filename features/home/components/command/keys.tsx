'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { IconCommand } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'motion/react';
import { Popover } from 'radix-ui';

import { playClickSound } from '@/lib/sounds';
import { GetInfo } from './get-info';
import { Hearts } from './hearts';
import { KeyCap } from './key-cap';

export const CommandKeys = () => {
    const [open, setOpen] = useState(false);
    const [pressed, setPressed] = useState({ command: false, i: false });
    const triggerRef = useRef<HTMLButtonElement>(null);
    const timers = useRef<number[]>([]);

    const clearTimers = () => {
        timers.current.forEach(window.clearTimeout);
        timers.current = [];
    };

    // ⌘ goes down, then I, then the window opens and both keys come back up.
    const press = useCallback(() => {
        const after = (ms: number, run: () => void) =>
            timers.current.push(window.setTimeout(run, ms));

        clearTimers();
        setPressed({ command: true, i: false });
        after(90, () => {
            setPressed({ command: true, i: true });
            playClickSound();
        });
        after(220, () => setOpen((value) => !value));
        after(420, () => setPressed({ command: false, i: false }));
    }, []);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const isShortcut =
                (event.metaKey || event.ctrlKey) &&
                !event.shiftKey &&
                !event.altKey &&
                event.key.toLowerCase() === 'i';

            if (!isShortcut || event.repeat) return;

            event.preventDefault();
            triggerRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
            });
            press();
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            clearTimers();
            setPressed({ command: false, i: false });
            setOpen(false);
        };
    }, [press]);

    return (
        <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger
                ref={triggerRef}
                aria-label="Get info (Command or Control + I)"
                className="flex cursor-pointer items-center gap-x-6 rounded-2xl outline-offset-8"
                onClick={(event) => {
                    // Open after the key animation instead of right away.
                    event.preventDefault();
                    press();
                }}
            >
                <KeyCap delay={0.2} pressed={pressed.command}>
                    <IconCommand aria-hidden className="size-10" />
                </KeyCap>
                <KeyCap
                    delay={0.45}
                    pressed={pressed.i}
                    className="text-4xl font-semibold"
                >
                    I
                </KeyCap>
            </Popover.Trigger>
            {open && <Hearts />}
            <AnimatePresence>
                {open && (
                    <Popover.Portal forceMount>
                        <Popover.Content
                            asChild
                            forceMount
                            side="top"
                            sideOffset={16}
                            collisionPadding={16}
                            aria-label="Merryvelliane Info"
                        >
                            <motion.div
                                className="z-60 w-72 origin-(--radix-popover-content-transform-origin) overflow-hidden rounded-2xl bg-popover font-apple text-popover-foreground shadow-2xl ring-1 ring-foreground/10"
                                initial={{ opacity: 0, scale: 0.3, y: 24 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.6, y: 12 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 380,
                                    damping: 28,
                                }}
                            >
                                <GetInfo />
                            </motion.div>
                        </Popover.Content>
                    </Popover.Portal>
                )}
            </AnimatePresence>
        </Popover.Root>
    );
};
