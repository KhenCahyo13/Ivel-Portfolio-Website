import { CalendarTask } from '@/types/calendar';
import { Contact } from '@/types/contact';
import { IconBrandLinkedin, IconMail, IconPhone } from '@tabler/icons-react';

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
        href: 'mailto:khencahyo02@gmail.com',
    },
    {
        icon: IconBrandLinkedin,
        label: 'linkedin',
        href: 'https://www.linkedin.com/in/khencahyo13/',
    },
    {
        icon: IconPhone,
        label: 'phone',
        href: 'tel:+628123456789',
    },
];
