import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Юрист | Профессиональные юридические услуги',
  description: 'Профессиональная юридическая помощь. Опыт работы более 15 лет.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
