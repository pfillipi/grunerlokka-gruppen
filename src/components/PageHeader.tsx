export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:pt-20">
      {eyebrow && (
        <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase">{eyebrow}</p>
      )}
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">
        {title}
      </h1>
      {intro && <p className="text-ink-soft mt-5 max-w-2xl text-lg leading-relaxed">{intro}</p>}
    </div>
  );
}
