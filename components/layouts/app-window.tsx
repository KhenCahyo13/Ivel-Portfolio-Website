import type { ReactNode } from 'react';
import { cn } from 'cn';

interface AppWindowProps {
    title: string;
    children: ReactNode;
    className?: string;
}

export const AppWindow = ({ title, children, className }: AppWindowProps) => (
    <section
        aria-label={title}
        className="flex max-h-[calc(100dvh-var(--page-offset))] w-full flex-1 flex-col overflow-hidden rounded-3xl bg-card shadow-lg ring-1 ring-muted"
    >
        <header className="flex items-center gap-x-4 border-b bg-muted/50 px-5 py-3">
            <div aria-hidden className="flex items-center gap-x-2">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-yellow-400" />
                <span className="size-3 rounded-full bg-green-400" />
            </div>
            <p className="font-apple text-sm font-medium text-muted-foreground">
                {title}
            </p>
        </header>
        <div className={cn('min-h-0 flex-1 overflow-y-auto', className)}>
            {children}
        </div>
    </section>
);
