import WorkCard from '@/components/data/work-card';
import { Reveal } from '@/components/motion';
import { workCases } from './data';

const Work = () => (
    <div className="grid gap-4 md:grid-cols-2">
        <h1 className="sr-only">Work</h1>
        {workCases.map((workCase, index) => (
            <Reveal
                key={workCase.caseLabel}
                delay={index * 0.1}
                // Rows repeat: one full-width card, then two side by side.
                className={index % 3 === 0 ? 'md:col-span-full' : undefined}
            >
                <WorkCard
                    caseLabel={workCase.caseLabel}
                    year={workCase.year}
                    title={workCase.title}
                    cover={workCase.cover}
                    stages={workCase.stages}
                    tags={workCase.tags}
                />
            </Reveal>
        ))}
    </div>
);

export default Work;
