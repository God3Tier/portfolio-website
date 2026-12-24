import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'God3Tier — Software Engineer', description: 'Projects in systems programming, backend engineering, cybersecurity challenges and software development.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
