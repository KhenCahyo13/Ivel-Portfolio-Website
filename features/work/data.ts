import { assets } from '@/lib/assets';
import type { WorkCase } from '@/types/work';

export const workCases: WorkCase[] = [
    {
        caseLabel: 'Case 1 - Dasaria',
        year: 2026,
        title: 'PRD Standard',
        cover: assets.cover.prdStandard,
        stages: [
            {
                label: 'Problem',
                text: 'Product requirements needed one shared, consistent format',
                stage: 'Discover',
            },
            {
                label: 'My Role',
                text: 'Project Manager, owning requirements and scope alignment',
                stage: 'Plan',
            },
            {
                label: 'Key Decision',
                text: 'Set up a PRD standard that teams can reuse',
                stage: 'Build',
            },
            {
                label: 'Result',
                text: 'Adopted across four projects and another team as the company standard',
                stage: 'Launch',
            },
        ],
        tags: ['PRD', 'Cross-team', 'HRIS'],
    },
    {
        caseLabel: 'Case 2 - Dasaria',
        year: 2026,
        title: 'Recruitment UAT Triage',
        cover: assets.cover.uatTriage,
        stages: [
            {
                label: 'Problem',
                text: '62 recruitment UAT findings to make sense of',
                stage: 'Discover',
            },
            {
                label: 'My Role',
                text: 'Coordinated the triage as Project Manager',
                stage: 'Plan',
            },
            {
                label: 'Key Decision',
                text: 'Separate bugs, change requests and user understanding items',
                stage: 'Build',
            },
            {
                label: 'Result',
                text: '13 bugs or gaps, 7 change requests and 42 understanding items',
                stage: 'Launch',
            },
        ],
        tags: ['UAT', 'Triage', 'Recruitment'],
    },
    {
        caseLabel: 'Case 3 - Dasaria',
        year: 2026,
        title: 'AI Meeting Minutes',
        cover: assets.cover.meetingMinutes,
        stages: [
            {
                label: 'Problem',
                text: 'Preparing meeting minutes took 4–5 hours',
                stage: 'Discover',
            },
            {
                label: 'My Role',
                text: 'Project Manager, improving the team workflow',
                stage: 'Plan',
            },
            {
                label: 'Key Decision',
                text: 'Use custom AI assistants to prepare the minutes',
                stage: 'Build',
            },
            {
                label: 'Result',
                text: 'About 2 hours, an estimated 50–60% time saving',
                stage: 'Launch',
            },
        ],
        tags: ['AI', 'Productivity', 'Notion'],
    },
    {
        caseLabel: 'Case 4 - SmartID Indonesia',
        year: 2026,
        title: 'Funding & Partnership Dashboards',
        cover: assets.cover.fundingDashboards,
        stages: [
            {
                label: 'Problem',
                text: 'Stakeholder needs had to become buildable specifications',
                stage: 'Discover',
            },
            {
                label: 'My Role',
                text: 'System Analyst and UI/UX Designer',
                stage: 'Plan',
            },
            {
                label: 'Key Decision',
                text: 'Review data structures and integrations with developers early',
                stage: 'Build',
            },
            {
                label: 'Result',
                text: 'Business rules, workflows, calculations and acceptance criteria defined',
                stage: 'Launch',
            },
        ],
        tags: ['System Analysis', 'UI Design', 'Dashboard'],
    },
];
