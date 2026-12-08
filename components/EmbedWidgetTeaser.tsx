import Link from "next/link";

export default function EmbedWidgetTeaser() {
  return (
    <section className="rounded-xl border border-dashed border-ink/20 bg-white p-6">
      <h2 className="text-lg font-semibold">Embed a calculator</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">
        Add one of our supported payroll calculators to your own website. Preview the widget and copy its HTML for free.
      </p>
      <Link
        href="/embed/"
        className="mt-4 inline-block rounded-lg bg-accent-strong px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-deep"
      >
        Browse calculator embeds
      </Link>
    </section>
  );
}
