import type { TablerIcon } from '@tabler/icons-react';
import type { KanbanColumnData } from './kanban';

export interface SprintStat {
    icon: TablerIcon;
    color: string;
    value: string;
    label: string;
}

export interface SprintRisk {
    title: string;
    owner: string;
    severity: 'High' | 'Medium' | 'Low';
    mitigation: string;
}

export interface Sprint {
    title: string;
    subtitle: string;
    icon: TablerIcon;
    color: string;
    stats: SprintStat[];
    columns: KanbanColumnData[];
    risks: SprintRisk[];
}
