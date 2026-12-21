import { useId } from 'react';
import { cn } from 'cn';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Pop } from '@/components/motion';
import type { Process } from '@/types/process';

interface ProcessCardProps extends Process {
    step: number;
    delay?: number;
}

const ProcessCard = ({
    step,
    title,
    description,
    tags,
    icon: Icon,
    color,
    delay = 0,
}: ProcessCardProps) => {
    const headingId = useId();

    return (
        <Card>
            <CardContent className="flex flex-1 flex-col">
                <article
                    aria-labelledby={headingId}
                    className="flex flex-1 flex-col gap-y-4"
                >
                    <header className="relative flex flex-col gap-y-4">
                        <Pop delay={delay + 0.2} rotate={-25} className="w-fit">
                            <div
                                aria-hidden
                                className={cn(
                                    'relative flex size-12 items-center justify-center rounded-[14px] text-white shadow-sm ring-1 ring-black/5',
                                    'after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/30 after:to-transparent',
                                    color
                                )}
                            >
                                <Icon className="relative size-6" />
                            </div>
                        </Pop>
                        <h2 id={headingId} className="text-lg font-semibold">
                            {title}
                        </h2>
                        <span
                            aria-hidden
                            className="absolute right-0 text-5xl font-bold opacity-30"
                        >
                            {String(step).padStart(2, '0')}
                        </span>
                    </header>
                    <p className="-mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                    <ul
                        aria-label="Deliverables"
                        className="flex flex-wrap items-center gap-2"
                    >
                        {tags.map((tag) => (
                            <li key={tag}>
                                <Badge variant="outline">{tag}</Badge>
                            </li>
                        ))}
                    </ul>
                </article>
            </CardContent>
        </Card>
    );
};

export default ProcessCard;
