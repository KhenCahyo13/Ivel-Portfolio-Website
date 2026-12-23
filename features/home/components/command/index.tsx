import { Card, CardContent } from '@/components/ui/card';
import { CommandKeys } from './keys';

const HomeCommand = () => (
    <Card>
        <CardContent className="flex flex-1 items-center justify-center">
            <CommandKeys />
        </CardContent>
    </Card>
);

export default HomeCommand;
