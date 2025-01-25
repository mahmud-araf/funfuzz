'use client';

import { useEffect } from 'react';
import { useTheme } from '@/contexts/Theme_Context';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setTheme } = useTheme();

  const pathName = usePathname();

  const router = useRouter();

  useEffect(() => {
    // Set theme to admin when entering admin section
    setTheme('admin');
  }, []);

  useEffect(()=>{
    if(pathName==="/admin/dashboard")
    {
      router.push("/admin/dashboard/math-management");
    }
  },[pathName, router])

  return <div className="max-w-full min-h-screen">{children}</div>;
} 
