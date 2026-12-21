import ProcessCard from '@/components/data/process-card';
import { Reveal } from '@/components/motion';
import { Card, CardContent } from '@/components/ui/card';
import SprintBoard from './components/sprint-board';
import { processSteps, sprint } from './data';

const Process = () => (
    <div className="grid gap-4 md:grid-cols-5">
        <h1 className="sr-only">Process</h1>
        {processSteps.map((process, index) => (
            <Reveal key={process.title} delay={index * 0.08}>
                <ProcessCard
                    step={index + 1}
                    title={process.title}
                    description={process.description}
                    tags={process.tags}
                    icon={process.icon}
                    color={process.color}
                    delay={index * 0.08}
                />
            </Reveal>
        ))}
        <Reveal delay={0.4} className="md:col-span-full md:mt-2">
            <Card>
                <CardContent>
                    <SprintBoard
                        title={sprint.title}
                        subtitle={sprint.subtitle}
                        icon={sprint.icon}
                        color={sprint.color}
                        stats={sprint.stats}
                        columns={sprint.columns}
                        risks={sprint.risks}
                    />
                </CardContent>
            </Card>
        </Reveal>
    </div>
);

export default Process;
