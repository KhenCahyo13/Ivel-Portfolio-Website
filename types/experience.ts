export interface ExperienceRole {
    role: string;
    company: string;
    period: string;
    summary: string;
    highlights?: string[];
    /** Sub-sections inside one role, each with its own bullets. */
    groups?: { title: string; highlights: string[] }[];
    current?: boolean;
}

export interface StickyNoteData {
    text: string;
    color: string;
    bar: string;
    rotate: string;
}
