export interface ExperienceRole {
    role: string;
    company: string;
    period: string;
    highlights: string[];
    current?: boolean;
}

export interface StickyNoteData {
    text: string;
    color: string;
    bar: string;
    rotate: string;
}
