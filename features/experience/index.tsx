import ExperienceCard from '@/components/data/experience-card';
import StickyNote from '@/components/data/sticky-note';
import { AppWindow } from '@/components/layouts';
import { experiences, stickyNotes } from './data';

const Experience = () => (
    <>
        <h1 className="sr-only">Experience</h1>
        <AppWindow
            title="Career board"
            className="flex flex-col gap-y-8 bg-background bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-6 md:p-8"
        >
            <ul
                aria-label="Working principles"
                className="flex flex-wrap justify-end gap-4"
            >
                {stickyNotes.map((note) => (
                    <li
                        key={note.text}
                        className="w-[calc(50%-0.5rem)] sm:w-auto"
                    >
                        <StickyNote
                            text={note.text}
                            color={note.color}
                            bar={note.bar}
                            rotate={note.rotate}
                        />
                    </li>
                ))}
            </ul>
            <ol className="relative flex flex-col gap-y-5 pl-12 before:absolute before:inset-y-0 before:left-2.75 before:w-0.5 before:bg-border">
                {experiences.map((experience) => (
                    <ExperienceCard
                        key={experience.role}
                        role={experience.role}
                        company={experience.company}
                        period={experience.period}
                        highlights={experience.highlights}
                        current={experience.current}
                    />
                ))}
            </ol>
        </AppWindow>
    </>
);

export default Experience;
