import WorkCard from '@/components/data/work-card';
import { workCases } from './data';

const Work = () => (
    <div className="grid gap-4 md:grid-cols-2">
        <h1 className="sr-only">Work</h1>
        {workCases.map((workCase) => (
            <div key={workCase.caseLabel} className="md:col-span-full">
                <WorkCard
                    caseLabel={workCase.caseLabel}
                    year={workCase.year}
                    title={workCase.title}
                    stages={workCase.stages}
                    tags={workCase.tags}
                />
            </div>
        ))}
    </div>
);

export default Work;
