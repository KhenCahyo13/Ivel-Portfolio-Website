import { Card, CardContent } from '@/components/ui/card';
import { calendarTask } from '../../data';
import { cn } from 'cn';
import { formatCalendarStatus } from '@/lib/sentences';
import { CountUp, Stagger, StaggerItem } from '@/components/motion';

const HomeCalendar = () => (
    <Card className="flex-1">
        <CardContent>
            <div className="flex flex-col gap-y-2">
                <p className="font-apple font-semibold tracking-widest text-destructive">
                    THURSDAY
                </p>
                <CountUp
                    value={17}
                    className="text-4xl font-medium md:text-5xl"
                />
            </div>
            <Stagger as="ul" delay={0.3} className="my-4 flex flex-col gap-y-3">
                {calendarTask.map((task) => (
                    <StaggerItem
                        as="li"
                        key={task.title}
                        hidden={{ x: -16, y: 0 }}
                        className="flex flex-col gap-y-0.5 border-l-4 pl-3"
                    >
                        <p className="font-medium text-muted-foreground">
                            {task.title}
                        </p>
                        <p
                            className={cn(
                                'text-[13px]',
                                task.status === 'completed'
                                    ? 'text-green-500'
                                    : task.status === 'in-progress'
                                      ? 'text-yellow-500'
                                      : 'text-destructive'
                            )}
                        >
                            {formatCalendarStatus(task.status)}
                        </p>
                    </StaggerItem>
                ))}
            </Stagger>
            <p className="text-[13px] text-muted-foreground">
                3 tasks available today
            </p>
        </CardContent>
    </Card>
);

export default HomeCalendar;
