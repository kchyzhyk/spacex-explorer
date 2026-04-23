import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import {Providers} from './providers';
import Link from 'next/link';
import './globals.css';

const inter = Inter({subsets: ['latin']});

export const metadata: Metadata = {
    title: 'SpaceX Explorer',
    description: 'Explore SpaceX launches, rockets, and missions',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 min-h-screen`}>
        <Providers>
            <nav className="bg-white dark:bg-gray-800 shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
                            🚀 SpaceX Explorer
                        </Link>
                        <Link href="/launches" className="text-gray-700 dark:text-gray-300 hover:text-gray-900">
                            Launches
                        </Link>
                        <Link href="/favorites" className="text-gray-700 dark:text-gray-300 hover:text-gray-900">
                            Favorites
                        </Link>
                    </div>
                </div>
            </nav>
            <main className="flex-grow">
                {children}
            </main>
        </Providers>
        </body>
        </html>
    );
}