import { MainLayout } from '@/components/main-layout';
import { TokenProvider } from '@/contexts/token-provider';

export default function Home() {
  return (
    <div className="bg-background h-screen w-screen">
      <TokenProvider>
        <MainLayout />
      </TokenProvider>
    </div>
  );
}
