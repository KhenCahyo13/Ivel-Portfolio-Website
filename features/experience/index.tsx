import ExperienceCard from '@/components/data/experience-card';
import StickyNote from '@/components/data/sticky-note';
import { AppWindow } from '@/components/layouts';
import { DrawLine, Pop, Reveal } from '@/components/motion';
import { experiences, stickyNotes } from './data';

const Experience = () => (
    <>
        <h1 className="sr-only">Experience</h1>
        <Reveal className="flex-1">
            <AppWindow
                title="Career board"
                className="flex flex-col gap-y-8 bg-background bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-6 md:p-8"
            >
                <ul
                    aria-label="Working principles"
                    className="flex flex-wrap justify-end gap-4"
                >
                    {stickyNotes.map((note, index) => (
                        <li
                            key={note.text}
                            className="w-[calc(50%-0.5rem)] sm:w-auto"
                        >
                            <Pop
                                delay={0.25 + index * 0.12}
                                y={-56}
                                rotate={index % 2 ? 10 : -10}
                                scale={0.9}
                                hover={{ y: -6, scale: 1.05 }}
                            >
                                <StickyNote
                                    text={note.text}
                                    color={note.color}
                                    bar={note.bar}
                                    rotate={note.rotate}
                                />
                            </Pop>
                        </li>
                    ))}
                </ul>
                <ol className="relative flex flex-col gap-y-5 pl-12">
                    <DrawLine className="absolute inset-y-0 left-2.75 w-0.5 bg-border" />
                    {experiences.map((experience, index) => (
                        <ExperienceCard
                            key={experience.role}
                            role={experience.role}
                            company={experience.company}
                            period={experience.period}
                            summary={experience.summary}
                            highlights={experience.highlights}
                            groups={experience.groups}
                            current={experience.current}
                            delay={0.3 + index * 0.12}
                        />
                    ))}
                </ol>
            </AppWindow>
        </Reveal>
    </>
);

export default Experience;
