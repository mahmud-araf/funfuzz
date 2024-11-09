import { usePathname, useRouter } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Front from "@/components/front";
import Footer from "@/components/footer";
import { ReactNode } from "react";

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 z-0">
        <Front />
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
        <SidebarProvider>
          <AppSidebar />
          <main className="flex-grow">
            <SidebarTrigger />
          </main>
        </SidebarProvider>
        <Footer />
      </div>
    </div>
  );
}
