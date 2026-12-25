import { NotesFolderGroup, NotesItem } from '@/types/notes';
import { IconCheck } from '@tabler/icons-react';

export const notesGroups: NotesFolderGroup[] = [
    {
        title: 'iCloud',
        folders: [{ name: 'About Merryvelliane', count: 5, selected: true }],
    },
    {
        title: 'On My Mac',
        folders: [{ name: 'Quick Notes' }],
    },
];

const skills = [
    'Project Management',
    'Product Requirements (PRD)',
    'Systems Analysis',
    'User Stories & Acceptance Criteria',
    'Stakeholder Management',
    'Sprint & Scope Management',
    'UI Design',
    'Notion Workflows',
];

export const notes: NotesItem[] = [
    {
        id: 'about',
        title: 'About',
        summary: (
            <div className="flex flex-col gap-y-4">
                <p className="leading-relaxed">
                    I&apos;m a Project Manager with system analysis experience,
                    focused on turning stakeholder needs into clear requirements
                    and practical digital solutions.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                    I enjoy bridging business and technical teams to keep
                    priorities clear and deliver solutions that meet real needs.
                </p>
            </div>
        ),
    },
    {
        id: 'current-role',
        title: 'Current Role',
        summary: (
            <div className="flex flex-col gap-y-4">
                <p className="text-muted-foreground">
                    At Dasaria I&apos;m a Project Manager leading HRIS and
                    internal operational initiatives with a team of three
                    developers and two product design and testing members. I
                    wrote a PRD standard that became the company standard, and
                    used custom AI assistants to cut meeting-minutes preparation
                    from 4–5 hours to about 2.
                </p>
                <p className="text-muted-foreground">
                    I also freelance as a System Analyst and UI/UX Designer at
                    SmartID Indonesia, writing functional specifications, user
                    stories and business rules, and designing interfaces for
                    internal business applications.
                </p>
            </div>
        ),
    },
    {
        id: 'background',
        title: 'Background',
        summary: (
            <div className="flex flex-col gap-y-4">
                <p className="text-muted-foreground">
                    Before this I was a Class Manager Intern at dibimbing.id,
                    guiding students and coordinating the Go Language Developer
                    and Digital Marketing programs.
                </p>
                <p className="text-muted-foreground">
                    At IEEE UB Student Branch I led a village-based IoT project
                    from planning to implementation.
                </p>
            </div>
        ),
    },
    {
        id: 'campus',
        title: 'Campus Life',
        summary: (
            <p className="text-muted-foreground">
                At the Faculty of Computer Science, Universitas Brawijaya, I
                served in BEM FILKOM as Staff and later Director General of
                Regeneration, overseeing 8 work programs in the Human Resource
                Development Ministry.
            </p>
        ),
    },
    {
        id: 'skills',
        title: 'Skills',
        summary: (
            <div className="@container">
                <ul className="grid gap-4 @sm:grid-cols-2">
                    {skills.map((skill) => (
                        <li
                            key={skill}
                            data-sep=", "
                            className="flex items-center gap-x-2"
                        >
                            <div
                                aria-hidden
                                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-400"
                            >
                                <IconCheck className="size-4 text-white" />
                            </div>
                            <span className="min-w-0 text-muted-foreground">
                                {skill}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        ),
    },
];
