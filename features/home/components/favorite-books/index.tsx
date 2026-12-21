import { CardSection } from '@/components/layouts';
import { assets } from '@/lib/assets';
import Image from 'next/image';
import { Stagger, StaggerItem } from '@/components/motion';

const tilts = [-6, 0, 6];

const HomeFavoriteBooks = () => (
    <CardSection title="Books" icon="appleBook">
        <div className="flex flex-col gap-y-4 overflow-y-auto md:flex-row md:items-center md:gap-x-8">
            <div className="flex max-w-64 flex-col gap-y-2">
                <h3 className="font-apple text-2xl font-semibold">
                    Love to Read
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    I love reading books, especially those that challenge my
                    perspective and expand my knowledge.
                </p>
            </div>
            <Stagger
                delay={0.2}
                gap={0.12}
                className="flex items-center gap-x-3"
            >
                {Array.from({ length: 3 }).map((_, index) => (
                    <StaggerItem
                        key={index}
                        className="min-w-0 shrink"
                        hidden={{ y: 40, x: -24, rotate: -14 }}
                        show={{ rotate: tilts[index] }}
                        hover={{ y: -10, rotate: 0, scale: 1.05 }}
                        transition={{
                            type: 'spring',
                            stiffness: 180,
                            damping: 16,
                        }}
                    >
                        <Image
                            src={assets.cover.filosofiTeras}
                            alt="Filosofi Teras Cover"
                            width={760}
                            height={1110}
                            className="h-auto w-28 max-w-full rounded shadow-lg ring-1 ring-muted"
                        />
                    </StaggerItem>
                ))}
            </Stagger>
        </div>
    </CardSection>
);

export default HomeFavoriteBooks;
