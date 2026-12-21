import type { ExperienceRole, StickyNoteData } from '@/types/experience';

export const stickyNotes: StickyNoteData[] = [
    {
        text: 'Flag risks early',
        color: 'from-yellow-100 to-yellow-200',
        bar: 'bg-yellow-300/70',
        rotate: '-rotate-1',
    },
    {
        text: 'Zero-downtime cutover',
        color: 'from-green-100 to-green-200',
        bar: 'bg-green-300/70',
        rotate: 'rotate-1',
    },
    {
        text: 'Listen first',
        color: 'from-pink-100 to-pink-200',
        bar: 'bg-pink-300/70',
        rotate: '-rotate-1',
    },
];

export const experiences: ExperienceRole[] = [
    {
        role: 'IT Project Manager',
        company: 'Nusantara Digital',
        period: '2023 – Present',
        current: true,
        highlights: [
            'Led 3 squads and 14 people across product and IT',
            'Raised on-time releases from 71% to 92%',
        ],
    },
    {
        role: 'Project Coordinator',
        company: 'Lintas Logistik',
        period: '2020 – 2023',
        highlights: [
            'Coordinated 5 vendor and internal workstreams',
            'Cut status reporting time by half',
        ],
    },
    {
        role: 'QA Analyst',
        company: 'Sagara Tech',
        period: '2018 – 2020',
        highlights: [
            'Ran sprint planning and release notes',
            'Closed a 40-ticket backlog in two sprints',
        ],
    },
];
