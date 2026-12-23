import { IconArrowUpLeft, IconPlayerPlayFilled } from '@tabler/icons-react';

import { Card, CardContent } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import Image from 'next/image';
import { assets } from '@/lib/assets';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { songs } from '../../data';

const HomeFavoriteSongs = () => (
    <Card className="gap-0 p-0">
        <CardContent className="p-0 font-apple">
            <div
                className="p-5"
                style={{
                    background: `linear-gradient(to bottom, color-mix(in oklab, var(--primary) 45%, transparent), transparent)`,
                }}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-x-2">
                        <Icon name="spotify" size={20} />
                        <h2 className="text-[13px] font-semibold">
                            Favorite Songs
                        </h2>
                    </div>
                    <a
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-x-2 text-[13px] font-semibold text-secondary-foreground"
                    >
                        Open in Spotify
                        <IconArrowUpLeft className="size-4 rotate-90" />
                    </a>
                </div>
                <div className="mt-6 flex items-end gap-x-4">
                    <Image
                        src={assets.cover.favoriteSongs}
                        alt="Favorite Songs Cover"
                        width={554}
                        height={554}
                        className="h-28 w-28 rounded-xl"
                    />
                    <div className="flex flex-1 items-center justify-between">
                        <div className="flex flex-col gap-y-1">
                            <p className="font-medium">Playlist</p>
                            <h3 className="text-2xl font-bold md:text-3xl">
                                Favorite Songs
                            </h3>
                            <p className="text-[13px] text-muted-foreground">
                                Merryvelliane - 24 Songs
                            </p>
                        </div>
                        <Button
                            className="md:size-12"
                            size="icon-lg"
                            aria-label="Play Favorite Songs"
                        >
                            <IconPlayerPlayFilled className="size-4 md:size-5" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mx-5 mt-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-[13px] text-muted-foreground">
                                #
                            </TableHead>
                            <TableHead className="text-[13px] text-muted-foreground">
                                Title
                            </TableHead>
                            <TableHead className="text-[13px] text-muted-foreground">
                                Plays
                            </TableHead>
                            <TableHead className="text-[13px] text-muted-foreground">
                                Duration
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {songs.map((item, index) => (
                            <TableRow
                                key={index}
                                className="relative border-0 hover:bg-muted has-focus-visible:bg-muted"
                            >
                                <TableCell className="text-[13px] font-medium">
                                    {index + 1}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-y-0.5">
                                        <p className="text-[13px] font-medium">
                                            <a
                                                href={item.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="after:absolute after:inset-0"
                                            >
                                                {item.title}
                                            </a>
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {item.artist}
                                        </p>
                                    </div>
                                </TableCell>
                                <TableCell className="text-[13px] font-medium">
                                    {item.plays}
                                </TableCell>
                                <TableCell className="text-[13px] font-medium">
                                    {item.duration}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
);

export default HomeFavoriteSongs;
