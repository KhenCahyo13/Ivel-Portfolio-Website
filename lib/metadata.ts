import type { Metadata } from 'next';
import { site } from './site';

const images = [
    { url: '/opengraph-image', width: 1200, height: 630, alt: site.title },
];

/** Canonical URL plus share cards for one page. */
export const pageMetadata = (
    path: string,
    title: string,
    description: string
): Metadata => {
    const fullTitle = path === '/' ? title : `${title} | ${site.name}`;

    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: path },
        openGraph: {
            type: 'website',
            locale: 'en_US',
            siteName: site.name,
            url: path,
            title: fullTitle,
            description,
            images,
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images,
        },
    };
};
