import { cn } from 'cn';
import KanbanBoard from '@/components/data/kanban-board';
import StatCard from '@/components/data/stat-card';
import { Badge } from '@/components/ui/badge';
import type { Sprint } from '@/types/sprint';
import SprintViews from '../sprint-views';

const SprintBoard = ({
    title,
    subtitle,
    icon: Icon,
    color,
    stats,
    columns,
    risks,
}: Sprint) => (
    <SprintViews
        label={title}
        heading={
            <div className="flex items-center gap-x-4">
                <div
                    aria-hidden
                    className={cn(
                        'relative flex size-12 shrink-0 items-center justify-center rounded-[14px] text-white shadow-sm ring-1 ring-black/5',
                        'after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/30 after:to-transparent',
                        color
                    )}
                >
                    <Icon className="relative size-6" />
                </div>
                <div className="flex flex-col gap-y-1">
                    <h2 className="text-xl font-semibold">{title}</h2>
                    <p className="text-muted-foreground">{subtitle}</p>
                </div>
            </div>
        }
        overview={
            <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                    <StatCard
                        key={stat.label}
                        icon={stat.icon}
                        color={stat.color}
                        value={stat.value}
                        label={stat.label}
                    />
                ))}
            </div>
        }
        board={
            <KanbanBoard
                columns={columns.map(({ icon: ColumnIcon, ...column }) => ({
                    ...column,
                    icon: <ColumnIcon className="relative size-4.5" />,
                }))}
            />
        }
        risks={
            <ul className="grid gap-4 md:grid-cols-3">
                {risks.map((risk) => (
                    <li
                        key={risk.title}
                        className="flex flex-col gap-y-3 rounded-[20px] bg-card p-4 shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                    >
                        <div className="flex items-center justify-between">
                            <Badge variant="outline">{risk.severity}</Badge>
                            <span className="text-sm text-muted-foreground">
                                {risk.owner}
                            </span>
                        </div>
                        <h3 className="text-[17px] leading-snug font-semibold">
                            {risk.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {risk.mitigation}
                        </p>
                    </li>
                ))}
            </ul>
        }
    />
);

export default SprintBoard;
