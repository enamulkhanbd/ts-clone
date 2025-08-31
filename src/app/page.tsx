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
        <div className="flex-1 h-full rounded-lg bg-zinc-900 flex items-center justify-center relative overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative z-10 p-8 rounded-lg bg-zinc-900/50 backdrop-blur-sm border border-zinc-700">
                <h2 className="text-xl font-semibold text-center text-foreground">Mock Canvas</h2>
                <p className="text-center text-muted-foreground text-sm mt-2">Your components will be rendered here.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
