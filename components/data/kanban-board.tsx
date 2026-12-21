'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from 'cn';
import type { KanbanTask } from '@/types/kanban';
import KanbanCard from './kanban-card';
import KanbanColumn from './kanban-column';

export interface KanbanBoardColumn {
    title: string;
    icon: ReactNode;
    color: string;
    accent: string;
    tasks: KanbanTask[];
}

interface KanbanBoardProps {
    columns: KanbanBoardColumn[];
}

const KanbanBoard = ({ columns }: KanbanBoardProps) => {
    const hintId = useId();
    const boardRef = useRef<HTMLDivElement>(null);
    const focusTask = useRef<string | null>(null);
    const [board, setBoard] = useState(columns);
    const [dragging, setDragging] = useState<string | null>(null);
    const [overColumn, setOverColumn] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
        if (!focusTask.current) return;
        boardRef.current
            ?.querySelector<HTMLElement>(
                `[data-task="${CSS.escape(focusTask.current)}"]`
            )
            ?.focus();
        focusTask.current = null;
    }, [board]);

    const moveTask = (task: string, to: string, beforeTask?: string) => {
        if (task === beforeTask) return;

        setBoard((prev) => {
            const moved = prev
                .flatMap((column) => column.tasks)
                .find((t) => t.title === task);
            if (!moved) return prev;

            return prev.map((column) => {
                const tasks = column.tasks.filter((t) => t.title !== task);
                if (column.title !== to) return { ...column, tasks };

                const index = beforeTask
                    ? tasks.findIndex((t) => t.title === beforeTask)
                    : -1;
                if (index < 0) return { ...column, tasks: [...tasks, moved] };
                return {
                    ...column,
                    tasks: [
                        ...tasks.slice(0, index),
                        moved,
                        ...tasks.slice(index),
                    ],
                };
            });
        });
        setAnnouncement(`Moved ${task} to ${to}`);
    };

    const endDrag = () => {
        setDragging(null);
        setOverColumn(null);
    };

    return (
        <div ref={boardRef}>
            <p id={hintId} className="sr-only">
                Drag a task to another column, or focus it and press the left or
                right arrow key to move it.
            </p>
            <p aria-live="polite" className="sr-only">
                {announcement}
            </p>
            <div className="grid gap-4 md:grid-cols-3">
                {board.map((column, columnIndex) => (
                    <KanbanColumn
                        key={column.title}
                        title={column.title}
                        icon={column.icon}
                        accent={column.accent}
                        count={column.tasks.length}
                        isOver={
                            dragging !== null && overColumn === column.title
                        }
                        onDragOver={(e) => {
                            if (dragging === null) return;
                            e.preventDefault();
                            setOverColumn(column.title);
                        }}
                        onDragLeave={(e) => {
                            if (
                                !e.currentTarget.contains(
                                    e.relatedTarget as Node
                                )
                            )
                                setOverColumn(null);
                        }}
                        onDrop={(e) => {
                            e.preventDefault();
                            if (dragging) moveTask(dragging, column.title);
                            endDrag();
                        }}
                    >
                        <ul className="flex min-h-20 flex-1 flex-col gap-y-2.5">
                            {column.tasks.map((task) => (
                                <li
                                    key={task.title}
                                    draggable
                                    tabIndex={0}
                                    data-task={task.title}
                                    aria-describedby={hintId}
                                    onDragStart={(e) => {
                                        e.dataTransfer.effectAllowed = 'move';
                                        e.dataTransfer.setData(
                                            'text/plain',
                                            task.title
                                        );
                                        setDragging(task.title);
                                    }}
                                    onDragEnd={endDrag}
                                    onDragOver={(e) => {
                                        if (dragging === null) return;
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setOverColumn(column.title);
                                    }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        if (dragging)
                                            moveTask(
                                                dragging,
                                                column.title,
                                                task.title
                                            );
                                        endDrag();
                                    }}
                                    onKeyDown={(e) => {
                                        const step =
                                            e.key === 'ArrowLeft'
                                                ? -1
                                                : e.key === 'ArrowRight'
                                                  ? 1
                                                  : 0;
                                        const target =
                                            board[columnIndex + step];
                                        if (!step || !target) return;
                                        e.preventDefault();
                                        focusTask.current = task.title;
                                        moveTask(task.title, target.title);
                                    }}
                                    className={cn(
                                        'cursor-grab rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing',
                                        dragging === task.title && 'opacity-40'
                                    )}
                                >
                                    <KanbanCard
                                        category={task.category}
                                        title={task.title}
                                        assignee={task.assignee}
                                        days={task.days}
                                        color={column.color}
                                        accent={column.accent}
                                    />
                                </li>
                            ))}
                        </ul>
                    </KanbanColumn>
                ))}
            </div>
        </div>
    );
};

export default KanbanBoard;
