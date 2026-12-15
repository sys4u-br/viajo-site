import type { Metadata } from 'next';
import './styles.css';
import './legal.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://viajo.app'),
  title: { default: 'Viajô — seu jeito de descobrir o Brasil', template: '%s | Viajô' },
  description: 'Explore lugares, registre suas experiências e transforme cada rolê em uma nova história.',
  openGraph: { title: 'Viajô — seu jeito de descobrir o Brasil', description: 'Explore, registre e avance no seu mapa.', url: 'https://viajo.app', siteName: 'Viajô', locale: 'pt_BR', type: 'website', images: [{ url: '/branding/viajo-logo-full.png', width: 512, height: 160, alt: 'Viajô' }] },
  twitter: { card: 'summary_large_image', title: 'Viajô — seu jeito de descobrir o Brasil', description: 'Explore, registre e avance no seu mapa.' },
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
