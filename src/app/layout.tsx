import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ClientToaster } from '@/components/providers/ClientToaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RoutineFlow - Build Better Habits',
  description: 'Track your daily habits, build sustainable routines, and achieve your goals with RoutineFlow.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ClientToaster />
      </body>
    </html>
  );
}
