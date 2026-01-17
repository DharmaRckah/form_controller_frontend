import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'MERN Machine Test',
  description: 'Next.js App Router with Auth & Stepper Form'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 antialiased">
        {/* App Content */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Global Toast Provider */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              fontSize: '14px'
            },
            success: {
              iconTheme: {
                primary: '#16a34a',
                secondary: '#ffffff'
              }
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#ffffff'
              }
            }
          }}
        />
      </body>
    </html>
  );
}
