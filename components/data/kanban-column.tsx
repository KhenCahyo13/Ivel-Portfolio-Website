import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from 'cn';

interface KanbanColumnProps extends Omit<ComponentProps<'section'>, 'title'> {
    title: string;
    icon: ReactNode;
    accent: string;
    count: number;
    isOver?: boolean;
}

const KanbanColumn = ({
    title,
    icon,
    accent,
    count,
    isOver = false,
    className,
    children,
    ...props
}: KanbanColumnProps) => {
    const headingId = useId();

    return (
        <section
            aria-labelledby={headingId}
            className={cn(
                'flex flex-col gap-y-3 rounded-3xl bg-secondary/70 p-3 ring-1 ring-foreground/5 backdrop-blur-xl transition-colors',
                isOver && 'bg-secondary ring-2 ring-primary/50',
                className
            )}
            {...props}
        >
            <header className="flex items-center justify-between px-1 pt-1">
                <div className="flex items-center gap-x-2.5">
                    <span
                        aria-hidden
                        className={cn(
                            'relative flex size-8 items-center justify-center rounded-[10px] text-white shadow-sm ring-1 ring-black/5',
                            'after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white/30 after:to-transparent',
                            accent
                        )}
                    >
                        {icon}
                    </span>
                    <h3 id={headingId} className="text-[17px] font-semibold">
                        {title}
                    </h3>
                </div>
                <span
                    aria-label={`${count} tasks`}
                    className="min-w-6 rounded-full bg-foreground/10 px-2 py-0.5 text-center text-[13px] font-semibold text-muted-foreground"
                >
                    {count}
                </span>
            </header>
            {children}
        </section>
    );
};

export default KanbanColumn;
