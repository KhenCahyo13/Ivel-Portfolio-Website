import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SplitText, Stagger, StaggerItem } from '@/components/motion';
import { IconChevronRight, IconDownload } from '@tabler/icons-react';
import Link from 'next/link';

const HomeGreeting = () => (
    <Card>
        <CardContent>
            <Stagger className="flex flex-col gap-y-4" delay={0.7}>
                <h1 className="text-3xl leading-snug font-semibold text-muted-foreground md:text-4xl">
                    <SplitText className="font-bold text-primary" delay={0.1}>
                        Merryvelliane
                    </SplitText>{' '}
                    <SplitText delay={0.19}>
                        is a Project Manager Based in
                    </SplitText>{' '}
                    <SplitText className="font-bold text-primary" delay={0.46}>
                        Malang, Indonesia
                    </SplitText>
                </h1>
                <StaggerItem>
                    <Separator />
                </StaggerItem>
                <StaggerItem>
                    <p className="text-base text-muted-foreground md:text-lg">
                        Welcome to my corner of the web. By day I turn unclear
                        requests and half-formed ideas into{' '}
                        <b>clear, practical plans</b> that teams can build and
                        deliver with confidence—across HRIS, internal
                        operational apps, and AI-assisted delivery workflows.
                    </p>
                </StaggerItem>
                <StaggerItem>
                    <p className="text-base text-muted-foreground md:text-lg">
                        Everything here is a small widget with something to
                        show: the calendar, the board, the playlist. Take your
                        time, click around, and see what you find ^^
                    </p>
                </StaggerItem>

                <StaggerItem className="mt-4 flex flex-col gap-y-2 md:flex-row md:items-center md:gap-x-2">
                    <Button size="lg" asChild>
                        <Link href="/work">
                            View Works <IconChevronRight />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg">
                        <IconDownload /> Download CV
                    </Button>
                </StaggerItem>
            </Stagger>
        </CardContent>
    </Card>
);

export default HomeGreeting;
