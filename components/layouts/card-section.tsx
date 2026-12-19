import { ReactNode, useId } from 'react';
import { Card, CardContent } from '../ui/card';
import { Icon, IconName } from '../ui/icon';

interface CardSectionProps {
    title: string;
    icon: IconName;
    children: ReactNode;
}

export const CardSection = ({ title, icon, children }: CardSectionProps) => {
    const titleId = useId();

    return (
        <section aria-labelledby={titleId}>
            <Card className="h-fit">
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-x-2">
                            <Icon name={icon} size={20} />
                            <h2
                                id={titleId}
                                className="text-[13px] font-semibold"
                            >
                                {title}
                            </h2>
                        </div>
                    </div>
                    <div className="mt-6">{children}</div>
                </CardContent>
            </Card>
        </section>
    );
};
