import { MainLayout } from '@/components/main-layout';
import { TokenProvider } from '@/contexts/token-provider';

export default function Home() {
  return (
    <TokenProvider>
      <MainLayout />
    </TokenProvider>
  );
}
