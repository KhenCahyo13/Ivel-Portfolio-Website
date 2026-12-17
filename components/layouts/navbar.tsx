import { IconMoon } from '@tabler/icons-react';
import { Button } from '../ui/button';

const menus = [
    {
        label: 'Home',
        href: '#',
    },
    {
        label: 'About',
        href: '#',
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
    <div className="flex items-center">
        <Button variant="outline" className="shadow-lg text-muted-foreground size-11" size='icon-lg'>
            <IconMoon className='size-4.5' />
        </Button>
        <div className="flex flex-1 justify-center">
            <div className="flex items-center gap-x-2 rounded-full border px-3 py-1.5 shadow-lg">
                {menus.map((menu) => (
                    <Button
                        key={menu.label}
                        variant="ghost"
                        className="rounded-full cursor-pointer text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    >
                        {menu.label}
                    </Button>
                ))}
            </div>
        </div>
    </div>
);
