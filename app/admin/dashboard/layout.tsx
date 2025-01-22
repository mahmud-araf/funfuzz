"use client";

import Sidebar from "@/components/admin/Sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "ROLE_ADMIN") {
      router.push("/");
    } else {
      setIsAdmin(true);
    }
  }, [router]);

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="h-screen flex">
      <Sidebar className="w-[300px] border-r" />
      <main className="flex-1 overflow-y-auto p-1 md:p-5">
        {children}
      </main>
    </div>
  );
}
