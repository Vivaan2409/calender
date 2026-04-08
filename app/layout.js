import './globals.css';

export const metadata = {
  title: 'Creative Wall Calendar',
  description: 'An interactive, premium wall calendar with mindmap notes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
