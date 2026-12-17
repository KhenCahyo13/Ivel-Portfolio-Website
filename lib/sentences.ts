import { CalendarTaskStatus } from '@/types/calendar';

export const formatCalendarStatus = (status: CalendarTaskStatus): string => {
    switch (status) {
        case 'completed':
            return 'Completed';
        case 'in-progress':
            return 'In Progress';
        case 'pending':
            return 'Pending';
        default:
            return '';
    }
};
