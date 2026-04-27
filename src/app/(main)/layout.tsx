import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { auth } from "@/lib/auth";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header user={session?.user} />
      <main className="max-w-6xl mx-auto px-4 py-6 flex-grow w-full">
        <div className="flex gap-6">
          <Sidebar />
          <div className="flex-grow min-w-0">{children}</div>
        </div>
      </main>
      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
        &copy; 2026 Craftly Internet. Built with Craftly Robot. From Bangladesh
        for the World.
      </footer>
    </div>
  );
}
