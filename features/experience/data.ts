import type { ExperienceRole, StickyNoteData } from '@/types/experience';

export const stickyNotes: StickyNoteData[] = [
    {
        text: 'Clear requirements first',
        color: 'from-yellow-100 to-yellow-200',
        bar: 'bg-yellow-300/70',
        rotate: '-rotate-1',
    },
    {
        text: 'Bridge business & tech',
        color: 'from-green-100 to-green-200',
        bar: 'bg-green-300/70',
        rotate: 'rotate-1',
    },
    {
        text: 'Keep priorities clear',
        color: 'from-pink-100 to-pink-200',
        bar: 'bg-pink-300/70',
        rotate: '-rotate-1',
    },
];

export const experiences: ExperienceRole[] = [
    {
        role: 'Project Manager',
        company: 'Dasaria',
        period: 'Jan 2026 – Present',
        summary:
            'Project Manager at Dasaria, leading the delivery of HRIS and internal operational initiatives, from requirements and scope alignment to design review, development, and testing.',
        current: true,
        highlights: [
            'Coordinate a team of three developers and two product design/testing members across HRIS and internal operational initiatives.',
            'Developed a PRD standard adopted across four projects and another internal team, becoming the company standard for product requirements.',
            'Manage evolving requirements by assessing effort with developers and aligning stakeholders on scope, priorities, and deferred enhancements.',
            'Review product designs against business requirements and development outputs against acceptance criteria, providing actionable feedback.',
            'Coordinated triage of 62 recruitment UAT findings: 13 bugs/development gaps, 7 change requests, and 42 user understanding items.',
            'Built a Notion workspace connecting requirements, tickets, timelines, and progress tracking.',
            'Lead daily briefings and weekly sprint reviews, reporting progress and blockers to the IT Manager.',
            'Cut estimated meeting-minutes preparation time by 50–60% (from 4–5 hours to about 2 hours) using custom AI assistants.',
        ],
    },
    {
        role: 'System Analyst',
        company: 'SmartID Indonesia · Freelance',
        period: 'Feb 2026 – Present',
        summary:
            'System Analyst and UI/UX Designer at SmartID, translating stakeholder needs into functional specifications and interface designs for internal business applications, working with developers to confirm feasibility.',
        current: true,
        highlights: [
            'Translate stakeholder requirements into functional specifications and user stories for internal business applications.',
            'Design user interfaces based on stakeholder needs and functional requirements.',
            'Define business rules, workflow transitions, reporting calculations, and acceptance criteria for funding and partnership dashboards.',
            'Review system flows, data structures, and integration requirements with developers to clarify implementation feasibility.',
        ],
    },
    {
        role: 'Class Manager Intern',
        company: 'dibimbing.id · Internship',
        period: 'Aug 2024 – Oct 2025',
        summary:
            'Class Manager responsible for guiding students and coordinating class delivery for the Go Language Developer and Digital Marketing programs. Worked with mentors before, during, and after classes to support a smooth learning experience, from class preparation to student assessment.',
        groups: [
            {
                title: 'Class Manager of Go Language Batch 01 (±6 months)',
                highlights: [
                    'Coordinated the implementation of the first batch of the Go Language Developer program.',
                    'Guided students throughout the program and moderated weekly classes.',
                    'Managed student assessments, including projects, assignments, post-tests, and coding exercises.',
                    'Coordinated with mentors on learning materials, assignment reviews, student questions, and class requirements.',
                    'Conducted customer journey research to understand the student learning experience.',
                ],
            },
            {
                title: 'Class Manager of Digital Marketing Batch 30 (±6 months)',
                highlights: [
                    'Guided students throughout the program as their point of contact for class-related needs.',
                    'Moderated weekly classes and facilitated interaction between students and mentors.',
                    'Managed student assessments, including projects, assignments, and post-tests.',
                    'Coordinated with mentors on learning materials, assignment reviews, student questions, and class requirements.',
                    'Conducted customer journey research to understand student needs across the program.',
                ],
            },
        ],
    },
    {
        role: 'Project Development Education Staff',
        company: 'IEEE UB Student Branch · Contract',
        period: 'Jan 2024 – Jan 2025',
        summary:
            'Project Development Education Staff and Project Leader for a village-based IoT project. Responsible for leading the team from planning to implementation, coordinating with the village, and organizing educational activities.',
        highlights: [
            'Led and coordinated the project team throughout planning and implementation.',
            'Developed the project timeline to organize activities and milestones.',
            'Coordinated with village stakeholders to support project implementation.',
            "Designed the event concept for the project's activities.",
            "Analyzed appropriate IoT technology suited to the village's needs.",
            'Developed a workshop on the functions and benefits of Azolla pinnata.',
        ],
    },
    {
        role: 'Director General of Regeneration - Human Resource Development Ministry',
        company: 'BEM FILKOM UB',
        period: 'Jan 2023 – Dec 2023',
        summary:
            'Director General of Regeneration in the Human Resource Development Ministry, responsible for student regeneration and self-development initiatives for students of the Faculty of Computer Science, Universitas Brawijaya.',
        highlights: [
            'Oversaw 8 work programs under the Human Resource Development Ministry.',
            'Developed a structured student regeneration process within the Faculty of Computer Science.',
            'Supervised student regeneration and self-development initiatives.',
            'Managed committee recruitment, including registration and interviews for 30+ applicants.',
            'Facilitated coordination with other ministries and supported soft skill development for 10 division members.',
        ],
    },
    {
        role: 'Staff of Human Resources Development Ministry',
        company: 'BEM FILKOM UB',
        period: 'Feb 2022 – Dec 2022',
        summary:
            'Staff of the Human Resource Development Ministry, contributing to the competency development of students at the Faculty of Computer Science, Universitas Brawijaya, through soft skill development and regeneration programs.',
        highlights: [
            "Supported the implementation of the ministry's work programs and initiatives.",
            'Contributed to soft skill development through the Leader of Tomorrow program.',
            'Supported student regeneration through Inaugurasi FILKOM X Awarding Dekan Cup 2022.',
            'Helped enhance self-development opportunities for Faculty of Computer Science students.',
        ],
    },
];
