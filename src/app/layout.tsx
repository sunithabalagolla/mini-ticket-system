import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TicketFlow — Modern Ticket Management',
  description: 'Resolve issues faster, ship with confidence.',
};

/* Prevent flash of wrong theme before hydration */
const themeScript = `
(function(){
  var s=localStorage.getItem('theme');
  var p=s||(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
  if(p==='dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="h-full">{children}</body>
    </html>
  );
}
