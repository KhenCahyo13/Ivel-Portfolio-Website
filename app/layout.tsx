import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { MotionProvider } from '@/components/motion';
import { Navbar } from '@/components/layouts';
import { PersonJsonLd } from '@/components/layouts/person-json-ld';
import { site } from '@/lib/site';

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.fullName, url: site.linkedin }],
    creator: site.fullName,
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#0c0c0c' },
    ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={cn('h-full', 'antialiased', 'font-sans', inter.variable)}
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="flex min-h-screen flex-col gap-y-6 px-4 py-4 [--page-offset:8.125rem] md:px-12 lg:px-24">
                <PersonJsonLd />
                <MotionProvider>
                    <Navbar />
                    <main className="mt-6 flex flex-1 flex-col">
                        {children}
                    </main>
                </MotionProvider>
            </body>
        </html>
    );
}
