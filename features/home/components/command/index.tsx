import { IconCommand } from '@tabler/icons-react';
import { Card, CardContent } from "@/components/ui/card";

const HomeCommand = () => (
    <Card>
        <CardContent className="flex flex-1 items-center justify-center">
            <div className="flex items-center gap-x-6">
                <div className="bg-white p-4 w-20 h-20 rounded-2xl shadow-lg ring-1 ring-muted flex items-center justify-center">
                    <IconCommand aria-label="Command" className="size-10" />
                </div>
                <div className="bg-white p-4 w-20 h-20 rounded-2xl shadow-lg ring-1 ring-muted flex items-center justify-center">
                    <span className="font-semibold text-4xl">K</span>
                </div>
            </div>
        </CardContent>
    </Card>
);

export default HomeCommand;