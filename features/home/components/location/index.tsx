import { IconMinus, IconPlus } from '@tabler/icons-react';
import Image from 'next/image';

import { Card, CardContent } from '@/components/ui/card';
import { assets } from '@/lib/assets';
import { TILE_SIZE, TILES } from './constants';

const Avatar = ({ size }: { size: number }) => (
    <Image
        src={assets.profilePictures.potoo}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
    />
);

const HomeLocation = () => (
    <Card className="p-0">
        <CardContent className="@container relative isolate aspect-square h-full w-full overflow-hidden p-0 font-apple">
            <div
                role="img"
                aria-label="Map of Dinoyo, Malang"
                className="absolute inset-0 -z-10 bg-[#f2efe9] brightness-105 saturate-[.7]"
            >
                {TILES.map((tile) => (
                    <Image
                        key={tile.key}
                        src={tile.src}
                        alt=""
                        width={TILE_SIZE}
                        height={TILE_SIZE}
                        unoptimized
                        className="absolute max-w-none"
                        style={{
                            left: `calc(50% + ${tile.left}px)`,
                            top: `calc(50% + ${tile.top}px)`,
                        }}
                    />
                ))}
            </div>

            <p className="absolute top-2 right-3 text-[10px] text-neutral-600">
                ©{' '}
                <a href="https://www.openstreetmap.org/copyright">
                    OpenStreetMap
                </a>
            </p>

            {/* Accuracy halo, location dot and avatar pin */}
            <div className="absolute top-1/2 left-1/2 size-24 -translate-1/2 rounded-full bg-sky-400/20" />
            <div className="absolute top-1/2 left-1/2 size-3.5 -translate-1/2 rounded-full border-2 border-white bg-neutral-400 shadow" />
            <div className="absolute bottom-[calc(50%+14px)] left-1/2 -translate-x-1/2 drop-shadow-lg">
                <div className="relative rounded-full bg-white p-1">
                    <Avatar size={48} />
                    <div className="absolute -bottom-1 left-1/2 -z-10 size-3 -translate-x-1/2 rotate-45 bg-white" />
                </div>
            </div>

            <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-4rem)] items-center gap-x-2 rounded-2xl bg-white/90 py-2 pr-4 pl-2 shadow-md backdrop-blur @[17rem]:max-w-[calc(100%-7rem)]">
                <Avatar size={32} />
                <div className="min-w-0 leading-tight text-neutral-900">
                    <p className="truncate font-semibold">Merryvelliane</p>
                    <p className="truncate text-xs text-neutral-500">
                        Dinoyo, Malang
                    </p>
                </div>
            </div>

            {/* Decorative controls: the map is static */}
            <div
                aria-hidden
                className="absolute right-3 bottom-3 flex items-end gap-x-2 text-neutral-900"
            >
                <div className="flex flex-col items-center rounded-full bg-white shadow-md">
                    <IconPlus className="m-2 size-4" />
                    <span className="h-px w-5 bg-neutral-200" />
                    <IconMinus className="m-2 size-4" />
                </div>
            </div>
            <div
                aria-hidden
                className="absolute right-14 bottom-3 hidden size-8 items-center justify-center rounded-full border-2 border-transparent border-t-red-500 bg-white text-xs font-bold text-neutral-900 shadow-md @[17rem]:flex"
            >
                N
            </div>
        </CardContent>
    </Card>
);

export default HomeLocation;
