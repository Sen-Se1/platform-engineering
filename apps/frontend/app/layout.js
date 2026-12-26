import './globals.css';

export const metadata = {
  title: 'platform-engineering',
  description: 'Génère une Internal Developer Platform complète pour une application microservices Next.js / Express',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
