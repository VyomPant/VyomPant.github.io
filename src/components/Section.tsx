type Props = {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
};

/**
 * Two-column section: the title sits in a narrow rail on the left (sticky on
 * large screens) and the content reads on the right.
 */
export function Section({ id, title, note, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-10">
        <header className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <h2 id={`${id}-title`} className="text-2xl font-medium tracking-tight">
              {title}
            </h2>
            {note && <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted">{note}</p>}
          </div>
        </header>
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}
