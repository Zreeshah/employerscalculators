"use client";

import { useRef, useState } from "react";
import { SITE_URL } from "@/lib/seo";

export default function EmbedSnippet({
  slug,
  label,
  height,
  path,
}: {
  slug: string;
  label: string;
  height: number;
  path: string;
}) {
  const [preview, setPreview] = useState(false);
  const [attribution, setAttribution] = useState(false);
  const [status, setStatus] = useState("");
  const code = useRef<HTMLTextAreaElement>(null);
  const snippet =
    `<iframe src="${SITE_URL}${path}" title="${label}" width="100%" height="${height}" style="display:block;border:0;border-radius:12px" loading="lazy"></iframe>` +
    (attribution ? `\n<p>Calculator by <a href="${SITE_URL}/" rel="nofollow">Employers Calculators</a></p>` : "");

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(snippet);
      setStatus("Embed code copied.");
    } catch {
      code.current?.focus();
      code.current?.select();
      setStatus("Code selected. Copy it with your keyboard or device menu.");
    }
  }

  return (
    <section id={slug} className="scroll-mt-24 rounded-xl border border-ink/10 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold">{label}</h3>
        <a href={`/${slug}/`} className="text-sm font-medium text-accent-strong hover:underline">
          Open full calculator &rarr;
        </a>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={copySnippet} className="rounded-lg bg-accent-strong px-4 py-2 text-sm font-semibold text-white hover:bg-accent-deep">
          Copy embed code
        </button>
        <button
          type="button"
          aria-expanded={preview}
          aria-controls={`preview-${slug}`}
          onClick={() => setPreview(!preview)}
          className="rounded-lg border border-ink/20 px-4 py-2 text-sm font-semibold text-accent-strong hover:bg-paper"
        >
          {preview ? "Hide embed preview" : "Preview embed"}
        </button>
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm text-ink/70">
        <input type="checkbox" checked={attribution} onChange={(event) => { setAttribution(event.target.checked); setStatus(""); }} />
        Include an optional credit link
      </label>
      <textarea
        ref={code}
        aria-label={`${label} embed code`}
        readOnly
        value={snippet}
        spellCheck={false}
        rows={4}
        className="mt-3 block w-full resize-y rounded-xl border border-ink/15 bg-paper p-3 font-mono text-xs leading-relaxed"
      />
      <p role="status" className="mt-1 text-sm text-ink/70">{status}</p>
      <div id={`preview-${slug}`} hidden={!preview} className="mt-4">
        {preview && (
          <iframe
            src={path}
            title={`${label} embed preview`}
            width="100%"
            height={Math.min(620, height)}
            className="block w-full rounded-lg border border-ink/15"
          />
        )}
      </div>
    </section>
  );
}
