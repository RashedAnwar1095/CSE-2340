// Reusable layout wrapper: every page gets the same max-width and padding.
// `children` is whatever the page puts between <PageShell> ... </PageShell>.
export default function PageShell({ title, description, actions, children }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </main>
  );
}
