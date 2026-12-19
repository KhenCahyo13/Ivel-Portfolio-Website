import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { IconChevronRight, IconDownload } from '@tabler/icons-react';

const HomeGreeting = () => (
    <Card>
        <CardContent>
            <div className="flex flex-col gap-y-4">
                <h1 className="text-3xl leading-snug font-semibold text-muted-foreground md:text-4xl">
                    <span className="font-bold text-primary">Khen Cahyo</span>{' '}
                    is a Fullstack Developer Based in{' '}
                    <span className="font-bold text-primary">
                        Malang, Indonesia
                    </span>
                </h1>
                <Separator />
                <p className="text-base text-muted-foreground md:text-lg">
                    Welcome to my corner of the web. By day I turn unclear
                    requests and half-formed ideas into clear, practical plans
                    that teams can build and deliver with confidence.
                </p>
                <p className="text-base text-muted-foreground md:text-lg">
                    Everything here is a small widget with something to show:
                    the calendar, the board, the playlist. Take your time, click
                    around, and see what you find.
                </p>
                <div className="mt-4 flex flex-col gap-y-2 md:flex-row md:items-center md:gap-x-2">
                    <Button size="lg">
                        View Case Studies <IconChevronRight />
                    </Button>
                    <Button variant="outline" size="lg">
                        <IconDownload /> Download CV
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
);

export default HomeGreeting;
