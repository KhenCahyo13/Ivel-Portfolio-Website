import { CardSection } from '@/components/layouts';
import { CountUp, Stagger, StaggerItem } from '@/components/motion';
import { projectTypes } from '../../data';
import { cn } from 'cn';

const HomeDeliveredProjects = () => (
    <CardSection title="Projects Delivered" icon="appleNotes">
        <Stagger as="ul" delay={0.2} className="flex flex-col gap-y-2">
            {projectTypes.map((item, index) => (
                <StaggerItem
                    as="li"
                    key={item.label}
                    hidden={{ x: -16, y: 0 }}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center gap-x-2">
                        <div
                            aria-hidden
                            className={cn(
                                'h-2.5 w-2.5 animate-pulse rounded-full',
                                item.color
                            )}
                        />
                        <span className="text-sm font-medium">
                            {item.label}
                        </span>
                    </div>
                    <CountUp
                        value={item.count}
                        delay={0.3 + index * 0.1}
                        className="text-sm font-semibold"
                    />
                </StaggerItem>
            ))}
        </Stagger>
        <p className="mt-6 text-sm text-muted-foreground">
            All totals are calculated starting in 2023
        </p>
    </CardSection>
);

export default HomeDeliveredProjects;
