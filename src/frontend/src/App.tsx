import { useEffect } from 'react';
import { LinkManager } from './features/cashPages/LinkManager';
import { DraftGenerator } from './features/drafts/DraftGenerator';
import { useActor } from './hooks/useActor';
import { Link2 } from 'lucide-react';

function App() {
  const { actor } = useActor();

  useEffect(() => {
    if (!actor) return;

    // Seed the backend with the user's cash pages on first load
    const seedData: [string, string][] = [
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=Easy12Kinyhebank', 'Easy12Kinyhebank'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=LeagalStegel', 'LeagalStegel'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=MoneyBunny420', 'MoneyBunny420'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=MakeMore1000', 'MakeMore1000'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=CashBot9000', 'CashBot9000'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=ClickAndBankToday', 'ClickAndBankToday'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=ZoomCash10000', 'ZoomCash10000'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=MakItWorkForYou', 'MakItWorkForYou'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=PovertyBuster', 'PovertyBuster'],
      ['https://deltadigital.a.explodely.com/?aff=dustyb49&pid=1184733408&tid=CryptoCrusher5000', 'CryptoCrusher5000'],
    ];

    actor.seedCashPages(seedData).catch(console.error);
  }, [actor]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Link2 className="h-6 w-6 text-foreground" />
            <h1 className="text-2xl font-semibold text-foreground">Cash Link Rotator</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <section>
          <LinkManager />
        </section>

        <section>
          <DraftGenerator />
        </section>
      </main>

      <footer className="border-t border-border mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'cash-link-rotator'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
