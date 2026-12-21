'use client';

import { IconAlertTriangle, IconLayoutKanban } from '@tabler/icons-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SprintViewsProps } from './types';

const triggerClassName =
    'h-auto gap-x-2 px-5 text-[15px] font-semibold data-active:bg-secondary dark:data-active:bg-secondary';

const SprintViews = ({
    label,
    heading,
    overview,
    board,
    risks,
}: SprintViewsProps) => (
    <section aria-label={label}>
        <Tabs defaultValue="board" className="gap-y-4">
            <header className="flex flex-wrap items-center justify-between gap-4">
                {heading}
                <TabsList
                    aria-label="Sprint view"
                    className="h-auto gap-x-1 bg-background ring-1 ring-foreground/10"
                >
                    <TabsTrigger value="board" className={triggerClassName}>
                        <IconLayoutKanban aria-hidden className="size-4" />
                        Board
                    </TabsTrigger>
                    <TabsTrigger value="risks" className={triggerClassName}>
                        <IconAlertTriangle aria-hidden className="size-4" />
                        Risks
                    </TabsTrigger>
                </TabsList>
            </header>
            {overview}
            <TabsContent value="board">{board}</TabsContent>
            <TabsContent value="risks">{risks}</TabsContent>
        </Tabs>
    </section>
);

export default SprintViews;
