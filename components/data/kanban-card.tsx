'use client';

import { IconClock } from '@tabler/icons-react';
import { motion } from 'motion/react';
import { cn } from 'cn';
import type { KanbanTask } from '@/types/kanban';

interface KanbanCardProps extends KanbanTask {
    color: string;
    accent: string;
}

const KanbanCard = ({
    category,
    title,
    assignee,
    days,
    color,
    accent,
}: KanbanCardProps) => (
    <motion.article
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="flex flex-col gap-y-4 rounded-[20px] bg-card p-4 ring-1 ring-black/5 dark:ring-white/10"
    >
        <p className={cn('text-sm font-semibold', color)}>{category}</p>
        <h4 className="text-[16px] leading-snug font-medium">{title}</h4>
        <footer className="flex items-center justify-between">
            <span
                title={`Assigned to ${assignee}`}
                className={cn(
                    'relative flex size-8.5 items-center justify-center rounded-full text-[13px] font-semibold text-black shadow-sm ring-1 ring-black/5',
                    'after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/30 after:to-transparent',
                    accent
                )}
            >
                <span aria-hidden className="relative font-semibold">
                    {assignee}
                </span>
                <span className="sr-only">Assigned to {assignee}</span>
            </span>
            <span className="flex items-center gap-x-1.5 text-muted-foreground">
                <IconClock aria-hidden className="size-4" />
                <time dateTime={`P${days}D`} className="text-[13px]">
                    {days}d
                </time>
            </span>
        </footer>
    </motion.article>
);

export default KanbanCard;
