import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { assets } from '@/lib/assets';
import { contactLinks } from '../../data';
import { Separator } from '@/components/ui/separator';
import { Pop, Stagger, StaggerItem } from '@/components/motion';

const HomeContact = () => (
    <Card>
        <CardContent>
            <div className="flex flex-col md:flex-row md:items-center">
                <div className="flex flex-col items-center gap-y-2">
                    <Pop>
                        <Avatar className="size-14">
                            <AvatarImage src={assets.profilePictures.potoo} />
                        </Avatar>
                    </Pop>
                    <p className="font-apple text-lg font-semibold">
                        Merryvelliane
                    </p>
                    <p className="-mt-1.5 text-[13px] text-muted-foreground">
                        Got an idea to test or a product to fix?
                    </p>
                </div>
                <Separator
                    orientation="vertical"
                    className="my-6 md:mx-8 md:my-0 data-vertical:h-px data-vertical:w-full md:data-vertical:h-auto md:data-vertical:w-px"
                />
                <Stagger
                    as="ul"
                    delay={0.3}
                    className="flex flex-1 items-center gap-x-2"
                >
                    {contactLinks.map((contact) => (
                        <StaggerItem
                            as="li"
                            key={contact.label}
                            hover={{ y: -3 }}
                            className="flex-1"
                        >
                            <a
                                href={contact.href}
                                className="flex w-full flex-col items-center gap-y-1 rounded-xl bg-card px-4 py-2 transition duration-200 hover:bg-muted"
                            >
                                <contact.icon className="size-5 text-primary" />
                                <span className="font-apple text-[13px] text-primary">
                                    {contact.label}
                                </span>
                            </a>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </CardContent>
    </Card>
);

export default HomeContact;
