import { cn } from 'cn';
import { CountUp, Pop } from '@/components/motion';
import type { SprintStat } from '@/types/sprint';

/** Splits "68%" or "4 days" into a number and the text that follows it. */
const parseValue = (value: string) => {
    const match = value.match(/^(\d+)(.*)$/);
    return match ? { number: Number(match[1]), suffix: match[2] } : null;
};

const StatCard = ({ icon: Icon, color, value, label }: SprintStat) => {
    const parsed = parseValue(value);

    return (
        <div className="flex flex-col gap-y-5 rounded-3xl bg-background p-5 ring-1 ring-foreground/5">
            <Pop rotate={-20} className="w-fit">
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
            </Pop>
            <dl className="flex flex-col-reverse gap-y-1">
                <dt className="text-[15px] text-muted-foreground">{label}</dt>
                <dd className="text-2xl font-bold tracking-tight whitespace-nowrap">
                    {parsed ? (
                        <CountUp value={parsed.number} suffix={parsed.suffix} />
                    ) : (
                        value
                    )}
                </dd>
            </dl>
        </div>
    );
};

export default StatCard;
