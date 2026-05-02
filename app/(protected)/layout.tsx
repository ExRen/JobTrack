import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { BottomTabBar } from "@/components/layout/BottomTabBar";
import { FloatingActionButton } from "@/components/layout/FloatingActionButton";
import { QueryProvider } from "@/components/providers/QueryProvider";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = await auth.getSession();

  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  return (
    <QueryProvider>
      <div className="min-h-screen bg-background">
        {/* Desktop Sidebar */}
        <Sidebar user={session.user} />

        {/* Mobile Navbar */}
        <Navbar user={session.user} />

        {/* Main Content Area */}
        <main className="lg:pl-64 pt-16 lg:pt-0 pb-20 lg:pb-0 min-h-screen">
          <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Tab Bar */}
        <BottomTabBar />

        {/* Desktop Floating Action Button */}
        <FloatingActionButton />
      </div>
    </QueryProvider>
  );
}
