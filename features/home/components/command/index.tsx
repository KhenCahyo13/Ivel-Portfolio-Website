import { IconCommand } from '@tabler/icons-react';
import { Card, CardContent } from '@/components/ui/card';

const HomeCommand = () => (
    <Card>
        <CardContent className="flex flex-1 items-center justify-center">
            <div className="flex items-center gap-x-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-4 shadow-lg ring-1 ring-muted">
                    <IconCommand aria-label="Command" className="size-10" />
                </div>
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-4 shadow-lg ring-1 ring-muted">
                    <span className="text-4xl font-semibold">K</span>
                </div>
            </div>
        </CardContent>
    </Card>
);

export default HomeCommand;
