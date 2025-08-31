import { MainLayout } from '@/components/main-layout';
import { TokenProvider } from '@/contexts/token-provider';

export default function Home() {
  return (
    <div className="bg-zinc-950 h-screen w-screen flex items-center justify-center p-8">
      <div className="w-full max-w-7xl h-full flex gap-8">
        <div className="w-[400px] h-full rounded-lg overflow-hidden shadow-2xl">
          <TokenProvider>
            <MainLayout />
          </TokenProvider>
        </div>
        <div className="flex-1 h-full rounded-lg bg-zinc-900 flex items-center justify-center">
            <p className="text-center text-muted-foreground text-sm">This is a mock canvas. In a real app, your components would be rendered here.</p>
        </div>
      </div>
    </div>
  );
}
