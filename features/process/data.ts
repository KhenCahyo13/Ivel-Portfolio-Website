import { KanbanColumnData } from '@/types/kanban';
import { Process } from '@/types/process';
import { Sprint } from '@/types/sprint';
import {
    IconBarrierBlock,
    IconBolt,
    IconCalendarClock,
    IconCircleDashedCheck,
    IconTargetArrow,
    IconCircleCheck,
    IconFlag,
    IconLoader,
    IconMap,
    IconProgress,
    IconRefresh,
    IconRocket,
} from '@tabler/icons-react';

export const processSteps: Process[] = [
    {
        title: 'Initiate',
        description:
            'Agree on the problem, the sponsor, and what success means.',
        tags: ['Charter'],
        icon: IconFlag,
        color: 'bg-indigo-400',
    },
    {
        title: 'Plan',
        description:
            'Break down scope, map risks, and set a realistic baseline.',
        tags: ['Roadmap'],
        icon: IconMap,
        color: 'bg-emerald-400',
    },
    {
        title: 'Execute',
        description: 'Keep work visible and clear blockers early.',
        tags: ['Board'],
        icon: IconBolt,
        color: 'bg-amber-400',
    },
    {
        title: 'Release',
        description: 'Check readiness, plan rollback, and communicate.',
        tags: ['Charter'],
        icon: IconRocket,
        color: 'bg-red-400',
    },
    {
        title: 'Review',
        description: 'Measure the outcome and keep what worked.',
        tags: ['Retro'],
        icon: IconRefresh,
        color: 'bg-violet-400',
    },
];

export const kanbanColumns: KanbanColumnData[] = [
    {
        title: 'To do',
        icon: IconLoader,
        color: 'text-amber-400',
        accent: 'bg-amber-400',
        tasks: [
            {
                category: 'QA',
                title: 'Draft test plan',
                assignee: 'DN',
                days: 2,
            },
            {
                category: 'Product',
                title: 'Define success metrics',
                assignee: 'KC',
                days: 3,
            },
        ],
    },
    {
        title: 'Doing',
        icon: IconProgress,
        color: 'text-sky-400',
        accent: 'bg-sky-400',
        tasks: [
            {
                category: 'Planning',
                title: 'Break down scope',
                assignee: 'KC',
                days: 4,
            },
            {
                category: 'Delivery',
                title: 'Clear open blockers',
                assignee: 'DN',
                days: 1,
            },
        ],
    },
    {
        title: 'Done',
        icon: IconCircleCheck,
        color: 'text-emerald-400',
        accent: 'bg-emerald-400',
        tasks: [
            {
                category: 'Kick-off',
                title: 'Align on the problem',
                assignee: 'KC',
                days: 1,
            },
            {
                category: 'Planning',
                title: 'Set the baseline',
                assignee: 'DN',
                days: 2,
            },
            {
                category: 'Review',
                title: 'Run the retro',
                assignee: 'KC',
                days: 1,
            },
        ],
    },
];

export const sprint: Sprint = {
    title: 'Sprint 14 - Billing cutover',
    subtitle: 'Illustrative example - day 6 of 10',
    icon: IconTargetArrow,
    color: 'bg-indigo-400',
    stats: [
        {
            icon: IconCircleDashedCheck,
            color: 'bg-emerald-400',
            value: '68%',
            label: 'Points done',
        },
        {
            icon: IconCalendarClock,
            color: 'bg-indigo-400',
            value: '4 days',
            label: 'Left in sprint',
        },
        {
            icon: IconBarrierBlock,
            color: 'bg-rose-400',
            value: '1',
            label: 'Open blocker',
        },
    ],
    columns: kanbanColumns,
    risks: [
        {
            title: 'Payment provider API rate limits',
            owner: 'KC',
            severity: 'High',
            mitigation:
                'Batch the cutover jobs and agree on a higher quota before release.',
        },
        {
            title: 'Invoice data mismatch after import',
            owner: 'DN',
            severity: 'Medium',
            mitigation:
                'Run a dry-run reconciliation and review the diffs with finance.',
        },
        {
            title: 'Rollback window is short',
            owner: 'KC',
            severity: 'Low',
            mitigation:
                'Rehearse the rollback twice and keep the old service warm.',
        },
    ],
};
