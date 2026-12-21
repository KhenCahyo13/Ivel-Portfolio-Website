import { useId } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { WorkCase } from '@/types/work';
import Image from 'next/image';
import { assets } from '@/lib/assets';

const WorkCard = ({ caseLabel, year, title, stages, tags }: WorkCase) => {
    const headingId = useId();

    return (
        <Card>
            <CardContent>
                <article
                    aria-labelledby={headingId}
                    className="flex flex-col gap-y-6"
                >
                    <Image
                        src={assets.cover.platformMigration}
                        alt="Platform Migration"
                        width={2140}
                        height={480}
                        className="rounded-2xl"
                    />
                    <header className="flex flex-col gap-y-2">
                        <div className="flex items-center justify-between">
                            <p className="text-[13px] tracking-widest text-muted-foreground uppercase">
                                {caseLabel}
                            </p>
                            <time
                                dateTime={String(year)}
                                className="text-base font-semibold text-muted-foreground"
                            >
                                {year}
                            </time>
                        </div>
                        <h2 id={headingId} className="text-xl font-semibold">
                            {title}
                        </h2>
                    </header>
                    <ol className="grid auto-rows-fr gap-4 md:grid-cols-4">
                        {stages.map(({ label, text, stage }) => (
                            <li key={stage} className="flex flex-col gap-y-4">
                                <dl className="flex flex-1 flex-col gap-y-2 rounded-lg bg-secondary p-4">
                                    <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                                        {label}
                                    </dt>
                                    <dd className="text-base font-medium">
                                        {text}
                                    </dd>
                                </dl>
                                <div className="flex flex-col gap-y-2">
                                    <Progress
                                        value={100}
                                        className="h-2"
                                        aria-label={`${stage} stage progress`}
                                    />
                                    <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                        {stage}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <ul
                        aria-label="Tags"
                        className="flex flex-wrap items-center gap-2"
                    >
                        {tags.map((tag) => (
                            <li key={tag}>
                                <Badge
                                    variant="outline"
                                    className="px-3 py-3 text-[13px]"
                                >
                                    {tag}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </article>
            </CardContent>
        </Card>
    );
};

export default WorkCard;
