'use client';

import { IconMoon } from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
        href: '#',
    },
    {
        label: 'Process',
        href: '#',
    },
    {
        label: 'Experience',
        href: '#',
    },
    {
        label: 'Skills',
        href: '#',
    },
    {
        label: 'Contact',
        href: '#',
    },
];

const isActive = (pathname: string, href: string) =>
    href === '/'
        ? pathname === '/'
        : href.startsWith('/') &&
          (pathname === href || pathname.startsWith(`${href}/`));

export const Navbar = () => {
    const pathname = usePathname();

    return (
        <header className="flex items-center gap-x-3">
            <Button
                variant="outline"
                aria-label="Toggle theme"
                className="size-11 shrink-0 text-muted-foreground shadow-lg"
                size="icon-lg"
            >
                <IconMoon className="size-4.5" />
            </Button>
            <nav
                aria-label="Main"
                className="flex min-w-0 flex-1 justify-center"
            >
                <div className="flex max-w-full scrollbar-none items-center gap-x-1 overflow-x-auto rounded-full border px-2 py-1.5 shadow-lg [-ms-overflow-style:none] sm:gap-x-2 sm:px-3 [&::-webkit-scrollbar]:hidden">
                    {menus.map((menu) => {
                        const active = isActive(pathname, menu.href);

                        return (
                            <Button
                                key={menu.label}
                                variant="ghost"
                                className={cn(
                                    'shrink-0 cursor-pointer rounded-full px-3 text-muted-foreground hover:bg-primary/15 hover:text-primary sm:px-4',
                                    active && 'bg-primary/15 text-primary'
                                )}
                                asChild
                            >
                                <Link
                                    href={menu.href}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    {menu.label}
                                </Link>
                            </Button>
                        );
                    })}
                </div>
            </nav>
        </header>
    );
};
