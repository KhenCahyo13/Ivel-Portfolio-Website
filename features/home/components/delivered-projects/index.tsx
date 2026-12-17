import { CardSection } from '@/components/layouts';

const HomeDeliveredProjects = () => (
    <CardSection title="Projects Delivered" icon="appleNotes">
        <div className="flex flex-col gap-y-2">
            {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-x-2">
                        <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-indigo-500" />
                        <span className="text-sm font-semibold">Launch</span>
                    </div>
                    <span className="text-sm font-semibold">10</span>
                </div>
            ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
            All totals are calculated starting in 2023
        </p>
    </CardSection>
);

export default HomeDeliveredProjects;
