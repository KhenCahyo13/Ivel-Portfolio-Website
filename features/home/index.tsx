import { Card, CardContent } from '@/components/ui/card';
import HomeGreeting from './components/greeting';
import Image from 'next/image';
import { assets } from '@/lib/assets';
import HomeCalendar from './components/calendar';
import HomeContact from './components/contact';
import HomeFavoriteSongs from './components/favorite-songs';
import HomeFavoriteBooks from './components/favorite-books';
import HomeDeliveredProjects from './components/delivered-projects';
import HomeCommand from './components/command';
import { Reveal } from '@/components/motion';

const Home = () => (
    <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
            <HomeGreeting />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
            <Reveal delay={0.1} scale={0.92} y={24}>
                <Card className="flex-1 p-0">
                    <CardContent className="flex-1 p-0">
                        <Image
                            src={assets.profilePictures.potoo}
                            alt="Merryvelliane Profile Picture"
                            width={1470}
                            height={1470}
                            className="h-full w-full object-cover"
                            loading="eager"
                        />
                    </CardContent>
                </Card>
            </Reveal>
            <Reveal delay={0.16}>
                <HomeCalendar />
            </Reveal>
            <Reveal delay={0.24} className="md:col-span-full">
                <HomeContact />
            </Reveal>
        </div>
        <Reveal>
            <HomeFavoriteSongs />
        </Reveal>
        <div className="grid content-start gap-4 md:grid-cols-2">
            <Reveal className="md:col-span-full">
                <HomeFavoriteBooks />
            </Reveal>
            <Reveal delay={0.08}>
                <HomeDeliveredProjects />
            </Reveal>
            <Reveal delay={0.16}>
                <HomeCommand />
            </Reveal>
        </div>
    </div>
);

export default Home;
