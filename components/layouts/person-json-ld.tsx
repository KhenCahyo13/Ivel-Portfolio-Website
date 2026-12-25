import { assets } from '@/lib/assets';
import { site } from '@/lib/site';

const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.fullName,
    url: site.url,
    image: new URL(assets.profilePictures.potoo, site.url).toString(),
    jobTitle: 'Project Manager',
    description: site.description,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Malang',
        addressCountry: 'ID',
    },
    worksFor: { '@type': 'Organization', name: 'Dasaria' },
    alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Universitas Brawijaya',
    },
    sameAs: [site.linkedin],
};

/** Structured data that tells search engines who the site is about. */
export const PersonJsonLd = () => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, '\\u003c'),
        }}
    />
);
