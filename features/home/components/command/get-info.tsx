import Image from 'next/image';
import { Popover } from 'radix-ui';
import { assets } from '@/lib/assets';

const details = [
    { label: 'Kind', value: 'Project Manager' },
    { label: 'Where', value: 'Malang, Indonesia' },
    { label: 'Status', value: 'Open to collaborate' },
];

/** The body of the macOS-like "Get Info" window. */
export const GetInfo = () => (
    <>
        <div className="relative flex items-center justify-center border-b bg-muted/60 px-3 py-2.5">
            <Popover.Close
                aria-label="Close"
                className="absolute left-3 size-3 cursor-pointer rounded-full bg-[#ff5f57]"
            />
            <h2 className="text-[13px] font-semibold">Merryvelliane Info</h2>
        </div>
        <div className="flex items-center gap-x-3 border-b p-4">
            <Image
                src={assets.profilePictures.potoo}
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-xl object-cover"
            />
            <div className="flex flex-col gap-y-1">
                <p className="text-base font-semibold">Merryvelliane</p>
                <p className="text-[13px] text-muted-foreground">
                    2+ YoE as a Project Manager
                </p>
            </div>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 p-4 text-[13px]">
            {details.map((detail) => (
                <div key={detail.label} className="contents">
                    <dt className="text-muted-foreground">{detail.label}</dt>
                    <dd className="font-medium">{detail.value}</dd>
                </div>
            ))}
        </dl>
    </>
);
