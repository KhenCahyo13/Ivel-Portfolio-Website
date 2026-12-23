'use client';

import { useSyncExternalStore } from 'react';
import { CountUp } from '@/components/motion';

const subscribe = () => () => {};
const getSnapshot = () => new Date().toDateString();
// The visitor's date is unknown on the server, so nothing is prerendered.
const getServerSnapshot = () => '';

const HomeCalendarToday = () => {
    const today = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );
    const date = today ? new Date(today) : null;

    return (
        <div className="flex flex-col gap-y-2">
            <p className="min-h-6 font-apple font-semibold tracking-widest text-destructive uppercase">
                {date?.toLocaleDateString('en-US', { weekday: 'long' })}
            </p>
            <div className="min-h-10 text-4xl font-medium md:min-h-12 md:text-5xl">
                {date && <CountUp value={date.getDate()} />}
            </div>
        </div>
    );
};

export default HomeCalendarToday;
