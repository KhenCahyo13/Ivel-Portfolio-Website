import { CardSection } from '@/components/layouts';
import { assets } from '@/lib/assets';
import Image from 'next/image';

const HomeFavoriteBooks = () => (
    <CardSection title="Books" icon="appleBook">
        <div className="flex flex-col gap-y-4 overflow-y-auto md:items-center md:flex-row md:gap-x-8">
            <div className="flex max-w-64 flex-col gap-y-2">
                <h2 className="font-apple text-2xl font-semibold">
                    Love to Read
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    I love reading books, especially those that challenge my
                    perspective and expand my knowledge.
                </p>
            </div>
            <div className="flex items-center gap-x-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <Image
                        key={index}
                        src={assets.cover.filosofiTeras}
                        alt="Filosofi Teras Cover"
                        width={760}
                        height={1110}
                        className="h-auto w-28 rounded shadow-lg ring-1 ring-muted"
                    />
                ))}
            </div>
        </div>
    </CardSection>
);

export default HomeFavoriteBooks;
