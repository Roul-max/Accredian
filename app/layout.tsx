import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://enterprise.accredian.com'),
  title: 'Accredian Enterprise | Upskill Your Workforce',
  description: 'Empower your team with Accredian Enterprise programs. Data Science, AI, and Product Management courses for modern businesses.',
  openGraph: {
    title: 'Accredian Enterprise | Upskill Your Workforce',
    description: 'Empower your team with Accredian Enterprise programs.',
    url: 'https://enterprise.accredian.com',
    siteName: 'Accredian Enterprise',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#11141D]">
        {children}
      </body>
    </html>
  );
}
