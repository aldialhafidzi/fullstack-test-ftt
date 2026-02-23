'use client';

import DefaultHeader from '@/components/features/default-header';
import { Toaster } from "@/components/ui/sonner";
import './globals.css';

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className='p-4'>
        <QueryClientProvider client={queryClient}>
          <DefaultHeader />
          {children}
        </QueryClientProvider>
        <Toaster />
      </body>
    </html>
  );
}