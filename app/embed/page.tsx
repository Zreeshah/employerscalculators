import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, faqPageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import EmbedSnippet from "./EmbedSnippet";

export const metadata: Metadata = pageMetadata({
  title: "Free Embeddable UK Calculators",
  description:
    "Preview and copy free UK payroll calculator embeds, including Employee Cost, Employer NI, workplace pension and take-home pay.",
  path: "/embed",
});

const EMBEDDABLE = [
  { slug: "pro-rata-calculator", label: "Pro Rata Calculator", height: 900 },
  { slug: "employee-cost-calculator", label: "Employee Cost Calculator", height: 1550, path: "/embed/employee-cost-calculator/" },
  { slug: "employer-ni-calculator", label: "Employer NI Calculator", height: 950 },
  { slug: "take-home-pay-calculator", label: "Take-Home Pay Calculator", height: 1000 },
  { slug: "ssp-calculator", label: "SSP Calculator", height: 850 },
  { slug: "smp-calculator", label: "SMP Calculator", height: 950 },
  { slug: "holiday-entitlement-calculator", label: "Holiday Entitlement Calculator", height: 1000 },
  { slug: "workplace-pension-calculator", label: "Workplace Pension Calculator", height: 950 },
  { slug: "bradford-factor-calculator", label: "Bradford Factor Calculator", height: 800 },
];

const FAQ = [
  {
    question: "Is it really free to embed these calculators?",
    answer:
      "Yes. Embedding is free for commercial and non-commercial websites. The credit link beneath the widget is optional.",
  },
  {
    question: "Do the embedded calculators stay up to date?",
    answer:
      "The iframe loads the current version of the calculator on our site. When we update a tool, that update is reflected in your embed without a new snippet.",
  },
  {
    question: "Will an embed slow my website down?",
    answer:
      "The widget runs in its own iframe. The snippet uses lazy loading so the browser can defer loading until a visitor scrolls near it.",
  },
  {
    question: "Can I remove or change the attribution link?",
    answer:
      "Yes. The credit link under the iframe is optional. The widget itself may still include the source name or a link to the full calculator.",
  },
];

export default function EmbedPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold sm:text-4xl">
        Free embeddable UK payroll calculators
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/70">
        Add a UK payroll calculator to your own website without signing up or using an API key. Preview the widget, then copy its HTML. A credit link is optional.
      </p>

      <section className="mt-10 rounded-xl border border-ink/10 bg-white p-6">
        <h2 className="text-xl font-semibold">How to embed a calculator</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink/70">
          <li>Pick a calculator below and copy its snippet.</li>
          <li>Paste it into your page&rsquo;s HTML where you want the tool to appear.</li>
          <li>Test the embed on desktop and mobile. Adjust the <code>height</code> in the snippet if the widget needs more room.</li>
        </ol>
      </section>

      <h2 className="mt-14 text-2xl font-semibold">Ready-to-paste snippets</h2>
      <div className="mt-6 space-y-8">
        {EMBEDDABLE.map(({ slug, label, height, path }) => (
          <EmbedSnippet key={slug} slug={slug} label={label} height={height} path={path ?? `/${slug}/`} />
        ))}
      </div>

      <section className="mt-14 rounded-xl border border-ink/10 bg-white p-6">
        <h2 className="text-xl font-semibold">Embed terms</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/70">
          <li>Embedding is free for business, charity and personal websites.</li>
          <li>You can include or omit the optional credit link under the iframe.</li>
          <li>Don&rsquo;t present the calculators as official HMRC tools or imply government endorsement.</li>
          <li>Results are estimates based on published 2026/27 rates — see our{" "}
            <Link href="/terms/" className="text-accent-strong hover:underline">terms of use</Link>.
          </li>
          <li>For custom branding, get in touch via the{" "}
            <Link href="/contact/" className="text-accent-strong hover:underline">contact page</Link>.
          </li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Embed FAQ</h2>
        <dl className="mt-6 space-y-6">
          {FAQ.map((f) => (
            <div key={f.question}>
              <dt className="font-semibold">{f.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/70">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <JsonLd data={faqPageJsonLd(FAQ)} />
    </div>
  );
}
