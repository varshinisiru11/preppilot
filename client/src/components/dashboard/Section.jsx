export default function Section({ title, children, id }) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-card border border-border bg-surface p-4 shadow-soft"
    >
      <h2 id={id} className="mb-3 font-display text-base font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
