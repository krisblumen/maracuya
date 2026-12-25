import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maracuyá Collective | Estrategia, creatividad y producción con dirección real',
  description: 'Agencia boutique en CDMX. Unimos creatividad, estrategia y experiencia operativa para que tu marca venda más, conecte mejor y trascienda.',
  keywords: 'agencia creativa, estrategia de marca, marketing experiencial, producción de eventos, branding, CDMX, paid media, influencer marketing',
  openGraph: {
    title: 'Maracuyá Collective — Estrategia que conecta, ideas que trascienden',
    description: 'Creatividad + Estrategia + Experiencia = Resultados que trascienden.',
    type: 'website',
    url: 'https://maracuyacollective.com/',
    images: [
      {
        url: 'https://maracuyacollective.com/assets/img/instantanea_maracuya.jpg',
        width: 539,
        height: 515,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maracuyá Collective — Estrategia que conecta, ideas que trascienden',
    description: 'Creatividad + Estrategia + Experiencia = Resultados que trascienden.',
    images: ['https://maracuyacollective.com/assets/img/instantanea_maracuya.jpg'],
  },
  themeColor: '#3F245F',
};

const B = process.env.NEXT_PUBLIC_BASE ?? '';

const fontFaces = `
  @font-face {
    font-family: 'Hicheta';
    src: url('${B}/assets/fonts/Hicheta.ttf') format('truetype');
    font-weight: normal; font-style: normal; font-display: swap;
  }
  @font-face {
    font-family: 'Handgone';
    src: url('${B}/assets/fonts/Handgone.ttf') format('truetype');
    font-weight: normal; font-style: normal; font-display: swap;
  }
  @font-face {
    font-family: 'RetroFloral';
    src: url('${B}/assets/fonts/RetroFloral.ttf') format('truetype');
    font-weight: normal; font-style: normal; font-display: swap;
  }
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <style dangerouslySetInnerHTML={{ __html: fontFaces }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
