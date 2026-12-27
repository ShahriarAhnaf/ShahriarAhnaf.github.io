import type { Metadata } from 'next';
import { Archivo, Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({ variable: '--font-manrope', subsets: ['latin'], display: 'swap' });
const archivo = Archivo({ variable: '--font-archivo', subsets: ['latin'], display: 'swap' });
const title = 'Ahnaf Shahriar — Simantic Cofounder & CTO';
const description = 'Ahnaf Shahriar, cofounder & CTO at Simantic (YC F26). Projects and writing on firmware simulation, embedded systems, and computer architecture.';

export const metadata: Metadata = {
  metadataBase: new URL('https://shahriarahnaf.github.io/'),
  verification: { google: 'kejhEBczT_dYCPgZeMa-mbji_ipbjcAWYmMLXO8ZBUA' },
  title,
  description,
  alternates: { canonical: 'https://shahriarahnaf.github.io/' },
  openGraph: { type: 'website', title, description, url: 'https://shahriarahnaf.github.io/', siteName: 'Ahnaf Shahriar', images: ['/images/ahnaf.jpg'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-66B00THC9M" />
    <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-66B00THC9M');` }} />
  </head><body className={`${manrope.variable} ${archivo.variable}`}>{children}</body></html>;
}
