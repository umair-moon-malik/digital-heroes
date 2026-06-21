import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'PortfolioMaker — Build Your Portfolio in Minutes',
    template: '%s | PortfolioMaker',
  },
  description:
    'Create a stunning, public portfolio page in minutes — no account needed. Share your work, skills, and story with a unique link.',
  keywords: ['portfolio', 'portfolio builder', 'developer portfolio', 'personal website'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
