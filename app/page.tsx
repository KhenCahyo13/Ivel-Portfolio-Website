import Home from '@/features/home';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata = pageMetadata('/', site.title, site.description);

export default Home;
