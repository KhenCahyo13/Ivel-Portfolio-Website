import { assets } from '@/lib/assets';
import { CalendarTask } from '@/types/calendar';
import { Contact } from '@/types/contact';
import { ProjectType } from '@/types/projects';
import { Song } from '@/types/song';
import {
    IconBrandLinkedin,
    IconBrandWhatsapp,
    IconMail,
} from '@tabler/icons-react';

export const calendarTask: CalendarTask[] = [
    {
        title: 'Sprint Meeting',
        status: 'completed',
    },
    {
        title: 'Creating PRD',
        status: 'in-progress',
    },
    {
        title: 'Review Product Design',
        status: 'pending',
    },
];

export const contactLinks: Contact[] = [
    {
        icon: IconMail,
        label: 'email',
        href: 'mailto:merryvelliane@gmail.com',
    },
    {
        icon: IconBrandLinkedin,
        label: 'linkedin',
        href: 'https://www.linkedin.com/in/merryvelliane/',
    },
    {
        icon: IconBrandWhatsapp,
        label: 'phone',
        href: 'wa.me/6282132578212',
    },
];

export const songs: Song[] = [
    {
        title: 'Hey There Delilah',
        artist: 'Plain White Ts',
        plays: 3,
        duration: '03:52',
        href: 'https://open.spotify.com/track/4RCWB3V8V0dignt99LZ8vH?si=1e35a13086304fd2',
    },
    {
        title: 'Count on Me',
        artist: 'Bruno Mars',
        plays: 12,
        duration: '03:50',
        href: 'https://open.spotify.com/track/7l1qvxWjxcKpB9PCtBuTbU?si=4181240ea17f417c',
    },
    {
        title: 'Billionaire',
        artist: 'Travie McCoy',
        plays: 2,
        duration: '03:31',
        href: 'https://open.spotify.com/track/2M9ULmQwTaTGmAdXaXpfz5?si=52565316cff34f90',
    },
];

export const bookCovers: string[] = [
    assets.cover.filosofiTeras,
    assets.cover.filosofiTeras,
    assets.cover.filosofiTeras,
];

export const projectTypes: ProjectType[] = [
    {
        label: 'Cross-Functional Team',
        count: 5,
        color: 'bg-emerald-400',
    },
    {
        label: 'PRD Std Adoption',
        count: 4,
        color: 'bg-blue-400',
    },
    {
        label: 'Project Handled',
        count: 9,
        color: 'bg-amber-400',
    },
];
