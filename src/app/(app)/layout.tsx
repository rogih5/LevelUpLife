import AppHeader from '@/app/components/app-header';
import BottomNav from '@/app/components/bottom-nav';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 max-w-3xl mx-auto w-full p-4 pt-20 pb-24">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
