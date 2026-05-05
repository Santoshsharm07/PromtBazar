export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white py-16">
      <div className="container mx-auto max-w-3xl px-4">
        <h1 className="font-heading text-4xl font-bold text-slate-900">{title}</h1>
        <div className="prose prose-slate mt-8 max-w-none">{children}</div>
      </div>
    </main>
  );
}
