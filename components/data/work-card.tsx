import { useId } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    AnimatedProgress,
    Stagger,
    StaggerItem,
    ZoomReveal,
} from '@/components/motion';
import type { WorkCase } from '@/types/work';
import Image from 'next/image';

const WorkCard = ({
    caseLabel,
    year,
    title,
    cover,
    stages,
    tags,
}: WorkCase) => {
    const headingId = useId();

    return (
        <Card>
            <CardContent className="@container flex flex-1 flex-col">
                <article
                    aria-labelledby={headingId}
                    className="flex flex-1 flex-col gap-y-6"
                >
                    <ZoomReveal className="rounded-2xl">
                        <Image
                            src={cover}
                            alt={`${title} cover`}
                            width={2140}
                            height={480}
                            className="h-36 w-full object-cover object-left-top @2xl:h-auto"
                        />
                    </ZoomReveal>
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
                    <Stagger
                        as="ol"
                        delay={0.2}
                        gap={0.12}
                        className="grid auto-rows-fr gap-4 @2xs:grid-cols-2 @2xl:grid-cols-4"
                    >
                        {stages.map(({ label, text, stage }, index) => (
                            <StaggerItem
                                as="li"
                                key={stage}
                                className="flex flex-col gap-y-4"
                            >
                                <dl className="flex flex-1 flex-col gap-y-2 rounded-lg bg-secondary p-4">
                                    <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                                        {label}
                                    </dt>
                                    <dd className="text-base font-medium">
                                        {text}
                                    </dd>
                                </dl>
                                <div className="flex flex-col gap-y-2">
                                    <AnimatedProgress
                                        value={100}
                                        delay={0.7 + index * 0.45}
                                        className="h-2"
                                        aria-label={`${stage} stage progress`}
                                    />
                                    <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                        {stage}
                                    </span>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                    <Stagger
                        as="ul"
                        aria-label="Tags"
                        gap={0.07}
                        className="mt-auto flex flex-wrap items-center gap-2"
                    >
                        {tags.map((tag) => (
                            <StaggerItem
                                as="li"
                                key={tag}
                                hidden={{ y: 0, scale: 0.6 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 18,
                                }}
                            >
                                <Badge
                                    variant="outline"
                                    className="px-3 py-3 text-[13px]"
                                >
                                    {tag}
                                </Badge>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </article>
            </CardContent>
        </Card>
    );
};

export default WorkCard;
