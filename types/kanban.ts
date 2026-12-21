import type { TablerIcon } from '@tabler/icons-react';

export interface KanbanTask {
    category: string;
    title: string;
    assignee: string;
    days: number;
}

export interface KanbanColumnData {
    title: string;
    icon: TablerIcon;
    color: string;
    accent: string;
    tasks: KanbanTask[];
}
