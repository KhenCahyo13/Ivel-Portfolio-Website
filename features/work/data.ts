import type { WorkCase } from '@/types/work';

export const workCases: WorkCase[] = [
    {
        caseLabel: 'Case 1 - Dasaria',
        year: 2025,
        title: 'Platform Migration',
        stages: [
            {
                label: 'Problem',
                text: 'Aging servers caused outages for the sales team',
                stage: 'Discover',
            },
            {
                label: 'My Role',
                text: 'Owned plan and budget, and leading 8 engineers',
                stage: 'Plan',
            },
            {
                label: 'Key Decision',
                text: 'Migrate in waves, not in one night, to limit risk',
                stage: 'Build',
            },
            {
                label: 'Result',
                text: '40%, less unplanned downtime',
                stage: 'Launch',
            },
        ],
        tags: ['Migration', 'Cross-team', 'Risk'],
    },
];
