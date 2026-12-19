import { ReactNode } from 'react';

export type NotesFolder = {
    name: string;
    count?: number;
    selected?: boolean;
};

export type NotesFolderGroup = {
    title: string;
    folders: NotesFolder[];
};

export type NotesItem = {
    id: string;
    title: string;
    /** Shown under the note's heading and, clamped to one line, as the list preview. */
    summary: ReactNode;
};

export type NotesAccount = {
    name: string;
    avatar: string;
};
