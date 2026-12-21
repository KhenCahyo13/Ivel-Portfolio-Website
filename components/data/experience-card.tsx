import { useId } from 'react';
import { cn } from 'cn';
import type { ExperienceRole } from '@/types/experience';

const ExperienceCard = ({
    role,
    company,
    period,
    highlights,
    current = false,
}: ExperienceRole) => {
    const headingId = useId();

    return (
        <li className="relative">
            <span
                aria-hidden
                className={cn(
                    'absolute top-12 -left-12 size-6 rounded-full',
                    current
                        ? 'bg-emerald-400'
                        : 'border-2 border-muted-foreground bg-background'
                )}
            />
            <article
                aria-labelledby={headingId}
                className="grid gap-6 rounded-3xl bg-card p-6 ring-1 ring-foreground/10 md:grid-cols-[2fr_3fr] md:gap-8 md:p-7"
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
                <ul className="flex list-disc flex-col justify-center gap-y-2 pl-5 text-base marker:text-muted-foreground">
                    {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                    ))}
                </ul>
            </article>
        </li>
    );
};

export default ExperienceCard;
