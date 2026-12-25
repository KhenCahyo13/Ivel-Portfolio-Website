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
        title: 'Requirements',
        description:
            'Gather stakeholder needs and align on scope and priorities.',
        tags: ['Scope', 'Priorities'],
        icon: IconFlag,
        color: 'bg-indigo-400',
    },
    {
        title: 'Define',
        description:
            'Write the PRD, business rules, user stories and acceptance criteria.',
        tags: ['PRD', 'User Stories'],
        icon: IconMap,
        color: 'bg-emerald-400',
    },
    {
        title: 'Design Review',
        description:
            'Check product designs against business requirements and give actionable feedback.',
        tags: ['Review', 'Feedback'],
        icon: IconBolt,
        color: 'bg-amber-400',
    },
    {
        title: 'Development',
        description:
            'Assess effort with developers, run daily briefings and report blockers.',
        tags: ['Sprint', 'Daily Briefing'],
        icon: IconRocket,
        color: 'bg-red-400',
    },
    {
        title: 'Testing',
        description:
            'Verify output against acceptance criteria and triage UAT findings.',
        tags: ['UAT', 'Triage'],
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
                title: 'Prepare UAT scenarios',
                assignee: 'QA',
                days: 2,
            },
            {
                category: 'Product',
                title: 'Review deferred enhancements',
                assignee: 'PM',
                days: 1,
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
                category: 'Analysis',
                title: 'Define workflow transitions',
                assignee: 'PM',
                days: 3,
            },
            {
                category: 'Design',
                title: 'Review dashboard design',
                assignee: 'PM',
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
                title: 'Align scope and priorities',
                assignee: 'PM',
                days: 1,
            },
            {
                category: 'Product',
                title: 'Write the PRD',
                assignee: 'PM',
                days: 3,
            },
            {
                category: 'Ops',
                title: 'Set up Notion workspace',
                assignee: 'PM',
                days: 2,
            },
        ],
    },
];

export const sprint: Sprint = {
    title: 'HRIS & Internal Ops Sprint',
    subtitle: 'Example board · highlights from my work',
    icon: IconTargetArrow,
    color: 'bg-indigo-400',
    stats: [
        {
            icon: IconCircleDashedCheck,
            color: 'bg-emerald-400',
            value: '62',
            label: 'UAT findings triaged',
        },
        {
            icon: IconCalendarClock,
            color: 'bg-indigo-400',
            value: '4',
            label: 'Projects on my PRD standard',
        },
        {
            icon: IconBarrierBlock,
            color: 'bg-rose-400',
            value: '2 hrs',
            label: 'Meeting-minutes prep, was 4–5 hrs',
        },
    ],
    columns: kanbanColumns,
    risks: [
        {
            title: 'Requirements keep evolving',
            owner: 'PM',
            severity: 'High',
            mitigation:
                'Assess effort with developers, then align stakeholders on scope, priorities and deferrals.',
        },
        {
            title: 'Unclear implementation feasibility',
            owner: 'PM',
            severity: 'Medium',
            mitigation:
                'Review system flows, data structures and integration needs with developers early.',
        },
        {
            title: 'Users misread how a feature works',
            owner: 'QA',
            severity: 'Low',
            mitigation:
                'Separate understanding items from bugs and change requests during UAT triage.',
        },
    ],
};
