'use client';

import {
    IconFolderFilled,
    IconLayoutSidebar,
    IconMail,
} from '@tabler/icons-react';
import { motion } from 'motion/react';
import { ReactNode, useState } from 'react';

import { cn } from '@/lib/utils';
import { NotesAccount, NotesFolderGroup, NotesItem } from '@/types/notes';
import { Avatar, AvatarImage } from '../ui/avatar';

interface AppleNotesWindowProps {
    groups: NotesFolderGroup[];
    account: NotesAccount;
    listTitle: string;
    notes: NotesItem[];
    /** Content of the note pane. Wrap each note in an element whose id matches `notes[].id`. */
    children: ReactNode;
    title?: string;
    email?: string;
}

export const AppleNotesWindow = ({
    groups,
    account,
    listTitle,
    notes,
    children,
    title = 'Notes',
    email,
}: AppleNotesWindowProps) => {
    const [showSidebars, setShowSidebars] = useState(true);
    const [activeId, setActiveId] = useState(notes[0]?.id);

    return (
        <section
            aria-label={title}
            className="flex max-h-[calc(100dvh-var(--page-offset))] w-full flex-1 flex-col overflow-hidden rounded-2xl bg-card shadow-lg ring-1 ring-muted"
        >
            {/* Title bar */}
            <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b bg-muted/50 px-5 py-3">
                <div className="flex items-center gap-x-4">
                    <div aria-hidden className="flex items-center gap-x-2">
                        <span className="size-3 rounded-full bg-red-400" />
                        <span className="size-3 rounded-full bg-yellow-400" />
                        <span className="size-3 rounded-full bg-green-400" />
                    </div>
                    <button
                        type="button"
                        aria-label="Toggle sidebars"
                        aria-expanded={showSidebars}
                        onClick={() => setShowSidebars(!showSidebars)}
                        className="hidden cursor-pointer text-muted-foreground hover:text-foreground md:block"
                    >
                        <IconLayoutSidebar className="size-5" />
                    </button>
                </div>
                <p className="font-apple text-sm font-medium">{title}</p>
                <div className="flex items-center justify-end">
                    {email && (
                        <a
                            href={`mailto:${email}`}
                            aria-label="Send an email"
                            className="text-muted-foreground hover:text-foreground"
                        >
                            <IconMail className="size-5" />
                        </a>
                    )}
                </div>
            </header>

            {/* Workspace */}
            <div className="flex min-h-0 flex-1">
                <>
                    {/* Folders */}
                    <aside
                        aria-label="Notes folders"
                        className={cn(
                            'hidden min-h-0 flex-col justify-between overflow-y-auto border-r bg-muted px-4 pt-6',
                            showSidebars && 'md:flex'
                        )}
                    >
                        <div className="flex flex-col gap-y-6">
                            {groups.map((group) => (
                                <div
                                    key={group.title}
                                    className="flex flex-col gap-y-2.5"
                                >
                                    <p className="font-apple text-xs font-medium text-muted-foreground">
                                        {group.title}
                                    </p>
                                    <ul className="flex flex-col gap-y-2.5">
                                        {group.folders.map((folder) => (
                                            <li
                                                key={folder.name}
                                                className={cn(
                                                    'flex min-w-52 items-center gap-x-2 rounded-md px-2 py-2',
                                                    folder.selected &&
                                                        'bg-primary/15'
                                                )}
                                            >
                                                <IconFolderFilled
                                                    className={cn(
                                                        'size-4',
                                                        folder.selected
                                                            ? 'text-primary'
                                                            : 'text-muted-foreground'
                                                    )}
                                                />
                                                <span
                                                    className={cn(
                                                        'flex-1 font-apple text-[13px] font-medium',
                                                        !folder.selected &&
                                                            'text-muted-foreground'
                                                    )}
                                                >
                                                    {folder.name}
                                                </span>
                                                {folder.count !== undefined && (
                                                    <span className="text-xs text-muted-foreground">
                                                        {folder.count}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-x-3 border-t pt-3 pb-4">
                            <Avatar className="size-9">
                                <AvatarImage src={account.avatar} />
                            </Avatar>
                            <div className="flex flex-col gap-y-0.5">
                                <p className="font-apple text-[13px] font-medium">
                                    {account.name}
                                </p>
                                <span className="text-xs text-muted-foreground">
                                    {notes.length} notes
                                </span>
                            </div>
                        </div>
                    </aside>

                    {/* Note list */}
                    <nav
                        aria-label="Notes"
                        className={cn(
                            'hidden min-h-0 w-72 shrink-0 flex-col gap-y-5 overflow-y-auto border-r bg-muted/50 px-4 pt-6',
                            showSidebars && 'md:flex'
                        )}
                    >
                        <div className="flex items-center justify-between">
                            <p className="font-apple font-semibold">
                                {listTitle}
                            </p>
                            <span className="text-[13px] text-muted-foreground">
                                {notes.length} notes
                            </span>
                        </div>
                        <ul className="flex flex-col gap-y-1">
                            {notes.map((note, index) => (
                                <motion.li
                                    key={note.id}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.22, 1, 0.36, 1],
                                        delay: 0.35 + index * 0.07,
                                    }}
                                >
                                    <a
                                        href={`#${note.id}`}
                                        aria-current={
                                            note.id === activeId
                                                ? 'location'
                                                : undefined
                                        }
                                        onClick={() => setActiveId(note.id)}
                                        className={cn(
                                            'relative flex flex-col items-start gap-y-1 rounded-md px-4 py-2.5 text-left',
                                            note.id !== activeId &&
                                                'hover:bg-muted'
                                        )}
                                    >
                                        {note.id === activeId && (
                                            <motion.span
                                                layoutId="note-active"
                                                aria-hidden
                                                className="absolute inset-0 rounded-md bg-primary/15"
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 400,
                                                    damping: 32,
                                                }}
                                            />
                                        )}
                                        <span className="relative font-apple text-sm font-semibold">
                                            {note.title}
                                        </span>
                                        <div className="relative line-clamp-1 text-[13px] text-muted-foreground **:inline [&_:has(>svg)]:hidden [&_:is(p,li,h1,h2,h3,h4,div):not(:last-child)]:after:content-['_'] [&_[data-sep]:not(:last-child)]:after:content-[attr(data-sep)] [&_svg]:hidden">
                                            {note.summary}
                                        </div>
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </nav>
                </>

                {/* Note content */}
                <article className="min-w-0 flex-1 overflow-y-auto scroll-smooth px-6 py-8 md:px-12">
                    {children}
                </article>
            </div>
        </section>
    );
};
