import Link from "next/link";
import Image from "next/image";
import atlantic0 from "@/content/articles/atlantic-0.png";
import atlantic1 from "@/content/articles/atlantic-1.png";
import type { ReactNode } from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { type Article, type ArticleBlock, type FaqItem, slugify } from "@/lib/articles";
import FaqAccordion from "./FaqAccordion";
import Reveal from "./Reveal";

/** Renders **bold** and [text](url) inside a line of text. */
function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)|\[\[atlantic-([01])\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[4] !== undefined) {
      parts.push(<Image key={i++} src={m[4] === "0" ? atlantic0 : atlantic1} alt="" unoptimized className="inline-block align-middle" />);
    } else if (m[1] !== undefined) {
      parts.push(
        <strong key={i++} className="font-semibold text-white/90">
          {m[1]}
        </strong>
      );
    } else {
      const href = m[3];
      parts.push(
        href.startsWith("/") ? (
          <Link key={i++} href={href} className="text-accent-bright underline decoration-accent/40 underline-offset-2 hover:text-white">
            {m[2]}
          </Link>
        ) : (
          <a key={i++} href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-accent-bright underline decoration-accent/40 underline-offset-2 hover:text-white">
            {m[2]}
          </a>
        )
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function List({ ordered, items }: { ordered: boolean; items: string[] }) {
  if (ordered) {
    return (
      <ol className="my-5 grid gap-2.5">
        {items.map((it, n) => (
          <li key={n} className="flex gap-3.5 rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3">
            <span className="font-display mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-[12px] font-bold text-accent-bright">
              {n + 1}
            </span>
            <span className="text-[15px] leading-relaxed text-white/60">
              <Rich text={it.replace(/^\d+[.)]\s*/, "")} />
            </span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="my-5 grid gap-2.5">
      {items.map((it, n) => (
        <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-white/60">
          <CheckCircle2 className="mt-[3px] h-[18px] w-[18px] shrink-0 text-accent-bright" />
          <span>
            <Rich text={it} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function FaqAnswer({ item }: { item: FaqItem }) {
  return (
    <div className="space-y-3">
      {item.a.map((b, n) =>
        b.t === "p" ? (
          <p key={n}>
            <Rich text={b.text} />
          </p>
        ) : (
          <List key={n} ordered={b.t === "ol"} items={b.items} />
        )
      )}
    </div>
  );
}

function Block({ b }: { b: ArticleBlock }) {
  switch (b.t) {
    case "h2":
      return (
        <h2 id={slugify(b.text)} className="heading mb-4 mt-12 scroll-mt-28 text-[clamp(22px,2.4vw,30px)] first:mt-0">
          {b.text}
        </h2>
      );
    case "h3":
      return (
        <h3 id={slugify(b.text)} className="font-display mb-2 mt-7 scroll-mt-28 text-[18px] font-bold text-white">
          {b.text}
        </h3>
      );
    case "p":
      return (
        <p className="mb-4 text-[15px] leading-[1.8] text-white/70">
          <Rich text={b.text} />
        </p>
      );
    case "ul":
    case "ol":
      return <List ordered={b.t === "ol"} items={b.items} />;
    case "faq":
      return (
        <div id="faq" className="mt-14 scroll-mt-28">
          <h2 className="heading mb-2 text-[clamp(22px,2.4vw,30px)]">
            {b.title}
          </h2>
          {b.intro?.map((t, n) => (
            <p key={n} className="mb-3 text-[15px] leading-relaxed text-white/70">
              <Rich text={t} />
            </p>
          ))}
          <div className="mt-4 rounded-2xl border border-white/[0.06] bg-ink-card px-5 md:px-7">
            <FaqAccordion items={b.items.map((it) => ({ q: it.q, a: <FaqAnswer item={it} /> }))} />
          </div>
        </div>
      );
  }
}

/** Long-form guide section shown under a product's buy box. */
export default function ProductArticle({ article }: { article: Article }) {
  const toc = article.blocks.flatMap((b) =>
    b.t === "h2" ? [{ id: slugify(b.text), text: b.text }] : b.t === "faq" ? [{ id: "faq", text: "FAQs" }] : []
  );

  return (
    <section className="pb-16" aria-labelledby="guide-title">
      <div className="container-xl">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
          {/* Table of contents */}
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100vh_-_140px)] overflow-y-auto rounded-2xl border border-white/[0.06] bg-ink-card p-5">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">
                <BookOpen className="h-3.5 w-3.5 text-accent-bright" /> On this page
              </p>
              <ol className="grid gap-0.5">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="foot-laser block py-1.5 text-[12.5px] leading-snug text-white/65">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Article */}
          <article className="min-w-0 max-w-[780px]">
            <Reveal>
              <header className="mb-10 rounded-2xl border border-white/[0.06] bg-ink-card p-6 md:p-8" style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.07), rgba(255,255,255,0.015))" }}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-bright">
                  {article.tagline || "Buyer's guide"}
                </p>
                <h2 id="guide-title" className="scroll-mt-28 heading mb-4 text-[clamp(26px,3vw,38px)]">
                  {article.title}
                </h2>
                {article.intro.map((t, n) => (
                  <p key={n} className="mb-3 text-[15px] leading-[1.8] text-white/70 last:mb-0">
                    <Rich text={t} />
                  </p>
                ))}
              </header>
            </Reveal>
            {article.blocks.map((b, n) => (
              <Block key={n} b={b} />
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
