import { cn } from 'cn';
import type { SprintStat } from '@/types/sprint';

const StatCard = ({ icon: Icon, color, value, label }: SprintStat) => (
    <div className="flex flex-col gap-y-5 rounded-3xl bg-background p-5 ring-1 ring-foreground/5">
        <div
            aria-hidden
            className={cn(
                'relative flex size-12 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-black/5',
                'after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/30 after:to-transparent',
                color
            )}
        >
            <Icon className="relative size-6" />
        </div>
        <dl className="flex flex-col-reverse gap-y-1">
            <dt className="text-[15px] text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-bold tracking-tight whitespace-nowrap">
                {value}
            </dd>
        </dl>
    </div>
);

export default StatCard;
