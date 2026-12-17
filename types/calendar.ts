export type CalendarTaskStatus = 'completed' | 'in-progress' | 'pending';

export interface CalendarTask {
    title: string;
    status: CalendarTaskStatus;
}
