'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { playClickSound } from '@/lib/sounds';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const menus = [
    {
        label: 'Home',
        href: '/',
    },
    {
        label: 'About',
        href: '/about',
    },
    {
        label: 'Work',
        href: '/work',
    },
    {
        label: 'Process',
        href: '/process',
    },
    {
        label: 'Experience',
        href: '/experience',
    },
];

const isActive = (pathname: string, href: string) =>
    href === '/'
        ? pathname === '/'
        : href.startsWith('/') &&
          (pathname === href || pathname.startsWith(`${href}/`));

const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');

    try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
        // Storage can be unavailable (private mode); the toggle still works.
    }
};

export const Navbar = () => {
    const pathname = usePathname();

    return (
        <motion.header
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="sticky top-4 z-50 flex items-center gap-x-3"
        >
            <Button
                variant="outline"
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="size-11 shrink-0 bg-background/80 text-muted-foreground shadow-lg backdrop-blur-md hover:bg-background/90 dark:bg-background/80"
                size="icon-lg"
            >
                <IconMoon className="size-4.5 dark:hidden" />
                <IconSun className="hidden size-4.5 dark:block" />
            </Button>
            <nav
                aria-label="Main"
                className="flex min-w-0 flex-1 justify-center"
            >
                <div className="flex max-w-full scrollbar-none items-center gap-x-1 overflow-x-auto rounded-full border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md [-ms-overflow-style:none] sm:gap-x-2 sm:px-3 [&::-webkit-scrollbar]:hidden">
                    {menus.map((menu) => {
                        const active = isActive(pathname, menu.href);

                        return (
                            <Button
                                key={menu.label}
                                variant="ghost"
                                className={cn(
                                    'relative shrink-0 cursor-pointer rounded-full px-3 text-muted-foreground hover:bg-primary/15 hover:text-primary sm:px-4',
                                    active && 'text-primary'
                                )}
                                asChild
                            >
                                <Link
                                    href={menu.href}
                                    onClick={playClickSound}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="nav-active"
                                            aria-hidden
                                            className="absolute inset-0 rounded-full bg-primary/15"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 400,
                                                damping: 32,
                                            }}
                                        />
                                    )}
                                    <span className="relative">
                                        {menu.label}
                                    </span>
                                </Link>
                            </Button>
                        );
                    })}
                </div>
            </nav>
        </motion.header>
    );
};
