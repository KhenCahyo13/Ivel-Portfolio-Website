import { cn } from 'cn';
import type { StickyNoteData } from '@/types/experience';

const StickyNote = ({ text, color, bar, rotate }: StickyNoteData) => (
    <div
        className={cn(
            'relative flex h-24 w-full flex-col overflow-hidden rounded-xl bg-linear-to-b text-black sm:h-28',
            'shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_1px_2px_rgb(0_0_0/0.12),0_10px_20px_-6px_rgb(0_0_0/0.35)] ring-1 ring-black/10',
            color,
            rotate
        )}
    >
        <div
            aria-hidden
            className={cn(
                'flex h-5 shrink-0 items-center justify-center border-b border-black/5',
                bar
            )}
        >
            <span className="h-1 w-8 rounded-full bg-black/15" />
        </div>
        <p className="px-4 pt-3 font-apple text-sm leading-snug font-medium">
            {text}
        </p>
    </div>
);

export default StickyNote;
