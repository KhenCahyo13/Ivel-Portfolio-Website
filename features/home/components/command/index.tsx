import { IconCommand } from '@tabler/icons-react';
import { Card, CardContent } from '@/components/ui/card';
import { KeyCap } from './key-cap';

const HomeCommand = () => (
    <Card>
        <CardContent className="flex flex-1 items-center justify-center">
            <div className="flex items-center gap-x-6">
                <KeyCap
                    delay={0.2}
                    className="flex h-20 w-20 items-center justify-center rounded-2xl bg-background p-4 font-apple shadow-lg ring-1 ring-muted"
                >
                    <IconCommand aria-hidden className="size-10" />
                    <span className="sr-only">Command</span>
                </KeyCap>
                <KeyCap
                    delay={0.45}
                    className="flex h-20 w-20 items-center justify-center rounded-2xl bg-background p-4 font-apple text-4xl font-semibold shadow-lg ring-1 ring-muted"
                >
                    I
                </KeyCap>
            </div>
        </CardContent>
    </Card>
);

export default HomeCommand;
