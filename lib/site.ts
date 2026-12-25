// Set NEXT_PUBLIC_SITE_URL to the public domain. On Vercel the production
// domain is picked up automatically when the variable is missing.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
    url:
        process.env.NEXT_PUBLIC_SITE_URL ??
        (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000'),
    name: 'Merryvelliane',
    fullName: 'Merryvelliane Fitriatasa Fujianto',
    title: 'Merryvelliane - Project Manager in Malang, Indonesia',
    description:
        'Portfolio of Merryvelliane, a Project Manager with system analysis experience in Malang, Indonesia: HRIS delivery, PRDs, UAT triage and clear product plans.',
    linkedin: 'https://www.linkedin.com/in/merryvelliane/',
};

export const routes = ['/', '/about', '/work', '/process', '/experience'];
