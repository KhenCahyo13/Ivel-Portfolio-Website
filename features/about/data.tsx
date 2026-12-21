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

export const notes: NotesItem[] = [
    {
        id: 'about',
        title: 'About',
        summary: (
            <div className="flex flex-col gap-y-4">
                <p className="leading-relaxed">
                    I&apos;ve been poking around the internet since the 90s,
                    back when it screeched at you down a phone line. These days
                    I&apos;m a Senior Product Manager at Skyscanner.
                </p>
                <p className="leading-relaxed text-muted-foreground">
                    In my spare time I build small things online, write a
                    newsletter and help founders work out whether their idea is
                    any good before they spend a year building it. I also post
                    the odd thing on X.
                </p>
            </div>
        ),
    },
    {
        id: 'background',
        title: 'Background',
        summary: (
            <p className="text-muted-foreground">
                I didn&apos;t start in tech. I was a project manager in the
                environmental and engineering sector, building websites and side
                projects in the evenings. A couple of those sold, and eventually
                I took the hint. I moved into product in 2017 and haven&apos;t
                looked back.
            </p>
        ),
    },
    {
        id: 'interests',
        title: 'Interests',
        summary: (
            <p className="text-muted-foreground">
                Side projects are my version of a hobby. Plenty have flopped
                (there&apos; an archive), and two got acquired: fiilo, a
                3D-printed planter brand I ran from my flat, and NoCode, a
                directory that sold twice.
            </p>
        ),
    },
    {
        id: 'current-role',
        title: 'Current Role',
        summary: (
            <div className="flex flex-col gap-y-4">
                <p className="text-muted-foreground">
                    I&apos;m a Senior Product Manager at Skyscanner, working
                    remotely from Scotland. On the side I run free office hours
                    for founders who want to test an idea before they build it
                    (108 so far), write a monthly newsletter and tinker with
                    side projects.
                </p>
                <p className="text-muted-foreground">
                    Before Skyscanner I was a Senior Product Manager at two
                    no-code startups: Softr (first product hire) and Stacker
                    (YC-backed). Before that, I was Lead Product Manager at
                    Founder + Lightning, a London startup studio, taking
                    founders from idea to MVP and helping them raise $9m+ along
                    the way. I stayed on as their venture scout until March
                    2025.
                </p>
            </div>
        ),
    },
    {
        id: 'skills',
        title: 'Skills',
        summary: (
            <ul className="grid gap-4 md:grid-cols-2">
                <li data-sep=", " className="flex items-center gap-x-2">
                    <div
                        aria-hidden
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-400"
                    >
                        <IconCheck className="size-4 text-white" />
                    </div>
                    <span className="text-muted-foreground">
                        Project Management
                    </span>
                </li>
                <li data-sep=", " className="flex items-center gap-x-2">
                    <div
                        aria-hidden
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-400"
                    >
                        <IconCheck className="size-4 text-white" />
                    </div>
                    <span className="text-muted-foreground">
                        Idea Validation
                    </span>
                </li>
                <li data-sep=", " className="flex items-center gap-x-2">
                    <div
                        aria-hidden
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-400"
                    >
                        <IconCheck className="size-4 text-white" />
                    </div>
                    <span className="text-muted-foreground">
                        Team Management
                    </span>
                </li>
            </ul>
        ),
    },
];
