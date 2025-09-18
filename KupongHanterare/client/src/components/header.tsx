interface HeaderProps {
  stats?: {
    totalUsers: number;
    totalCoupons: number;
  };
}

export default function Header({ stats }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-2xl">
              ☕
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Cafékuponger</h1>
              <p className="text-sm text-muted-foreground">Skolkafé Kuponghantering</p>
            </div>
          </div>
          
          {stats && (
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <div className="text-center">
                <div data-testid="stats-total-users" className="font-semibold text-lg text-primary">
                  {stats.totalUsers}
                </div>
                <div className="text-muted-foreground">Användare</div>
              </div>
              <div className="text-center">
                <div data-testid="stats-total-coupons" className="font-semibold text-lg text-accent">
                  {stats.totalCoupons}
                </div>
                <div className="text-muted-foreground">Kuponger kvar</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
