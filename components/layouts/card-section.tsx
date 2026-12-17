import { ReactNode } from 'react';
import { Card, CardContent } from '../ui/card';
import { Icon, IconName } from '../ui/icon';

interface CardSectionProps {
    title: string;
    icon: IconName;
    children: ReactNode;
}

export const CardSection = ({ title, icon, children }: CardSectionProps) => (
    <Card className="h-fit">
        <CardContent>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-x-2">
                    <Icon name={icon} size={20} />
                    <p className="text-[13px] font-semibold">{title}</p>
                </div>
            </div>
            <div className='mt-6'>
                {children}
            </div>
        </CardContent>
    </Card>
);
