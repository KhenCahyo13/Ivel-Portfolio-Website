import { IconMoon } from '@tabler/icons-react';
import { Button } from '../ui/button';
import Link from 'next/link';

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

export const Navbar = () => (
    <div className="flex items-center gap-x-3">
        <Button
            variant="outline"
            className="size-11 shrink-0 text-muted-foreground shadow-lg"
            size="icon-lg"
        >
            <IconMoon className="size-4.5" />
        </Button>
        <div className="flex min-w-0 flex-1 justify-center">
            <div className="flex max-w-full [scrollbar-width:none] items-center gap-x-1 overflow-x-auto rounded-full border px-2 py-1.5 shadow-lg [-ms-overflow-style:none] sm:gap-x-2 sm:px-3 [&::-webkit-scrollbar]:hidden">
                {menus.map((menu) => (
                    <Button
                        key={menu.label}
                        variant="ghost"
                        className="shrink-0 cursor-pointer rounded-full px-3 text-muted-foreground hover:bg-primary/10 hover:text-primary sm:px-4"
                        asChild
                    >
                        <Link href={menu.href}>{menu.label}</Link>
                    </Button>
                ))}
            </div>
        </div>
    </div>
);
