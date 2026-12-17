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

const Home = () => (
    <>
        <div className="grid gap-4 md:grid-cols-2">
            <HomeGreeting />
            <div className="grid gap-4 md:grid-cols-2">
                <Card className="flex-1 p-0">
                    <CardContent className="p-0">
                        <Image
                            src={assets.profilePictures.khen}
                            alt="Khen Profile Picture"
                            width={328}
                            height={336}
                            className="h-auto w-full"
                            loading="eager"
                        />
                    </CardContent>
                </Card>
                <HomeCalendar />
                <div className="md:col-span-full">
                    <HomeContact />
                </div>
            </div>
            <HomeFavoriteSongs />
            <div className="grid content-start gap-4 md:grid-cols-2">
                <div className="md:col-span-full">
                    <HomeFavoriteBooks />
                </div>
                <HomeDeliveredProjects />
                <HomeCommand />
            </div>
        </div>
    </>
);

export default Home;
