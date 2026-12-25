import { useId } from 'react';
import { cn } from 'cn';
import { Pop, Reveal } from '@/components/motion';
import type { ExperienceRole } from '@/types/experience';

interface ExperienceCardProps extends ExperienceRole {
    delay?: number;
}

const Bullets = ({ items }: { items: string[] }) => (
    <ul className="flex list-disc flex-col gap-y-2 pl-5 marker:text-muted-foreground">
        {items.map((item) => (
            <li key={item}>{item}</li>
        ))}
    </ul>
);

const ExperienceCard = ({
    role,
    company,
    period,
    summary,
    highlights,
    groups,
    current = false,
    delay = 0,
}: ExperienceCardProps) => {
    const headingId = useId();

    return (
        <li className="relative">
            <Reveal delay={delay} x={-24} y={0}>
                <Pop
                    delay={delay + 0.15}
                    className="absolute top-12 -left-12 size-6"
                >
                    <span
                        aria-hidden
                        className={cn(
                            'relative block size-6 rounded-full',
                            current
                                ? 'bg-emerald-400'
                                : 'border-2 border-muted-foreground bg-background'
                        )}
                    >
                        {current && (
                            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
                        )}
                    </span>
                </Pop>
                <article
                    aria-labelledby={headingId}
                    className="grid items-start gap-6 rounded-3xl bg-card p-6 ring-1 ring-foreground/10 md:grid-cols-[2fr_3fr] md:gap-8 md:p-7"
                >
                    <header className="flex flex-col gap-y-1">
                        <h2 id={headingId} className="text-xl font-semibold">
                            {role}
                        </h2>
                        <p className="mt-2 text-sm font-medium tracking-widest text-muted-foreground uppercase">
                            {company}
                        </p>
                        <p className="mt-0.5 text-[13px] tracking-widest text-muted-foreground uppercase">
                            {period}
                        </p>
                    </header>
                    <div className="flex flex-col gap-y-4 text-[15px]">
                        <p className="leading-relaxed">{summary}</p>
                        {highlights && <Bullets items={highlights} />}
                        {groups?.map((group) => (
                            <section
                                key={group.title}
                                className="flex flex-col gap-y-2"
                            >
                                <h3 className="font-semibold">{group.title}</h3>
                                <Bullets items={group.highlights} />
                            </section>
                        ))}
                    </div>
                </article>
            </Reveal>
        </li>
    );
};

export default ExperienceCard;
