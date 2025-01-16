'use client';

import { useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setTheme } = useTheme();

  useEffect(() => {
    // Set theme to admin when entering admin section
    setTheme('admin');
  }, [setTheme]);

  return <>{children}</>;
} 