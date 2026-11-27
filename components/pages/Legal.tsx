import Link from "next/link";
import terms from "@/content/terms-and-conditions.json";
import { Breadcrumb } from "@/components/ui/small";
import { TermsIndex } from "./TermsIndex";

export function TermsPage() {
  const toc = terms.sections.map((s) => ({ id: `s${s.number}`, number: s.number, title: s.title }));
  return (
    <>
      <div className="bg-surface-muted px-margin py-sp-48">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms and conditions" }]} />
        <h1 className="mt-sp-20 text-[44px] font-normal uppercase leading-tight tracking-heading text-brand max-md:text-[32px]">Terms of Service</h1>
        <span aria-hidden className="mt-sp-16 block h-sp-2 w-14 bg-gold" />
      </div>
      <div className="mx-auto grid max-w-[1280px] gap-sp-48 px-margin py-sp-64 lg:grid-cols-[220px_1fr]">
        <TermsIndex items={toc} />
        <article className="max-w-[900px]">
          <h2 className="text-[26px] font-medium text-ink">{terms.welcome}</h2>
          {terms.intro.map((t) => <p key={t} className="mt-sp-16 text-[17px] leading-body text-ink-2">{t}</p>)}
          <p className="mt-sp-32 border-l-4 border-gold bg-surface-muted p-sp-20 text-md font-medium leading-body">{terms.agreement}</p>
          {terms.sections.map((s) => (
            <section key={s.number} id={`s${s.number}`} aria-labelledby={`h${s.number}`} className="mt-sp-64 scroll-mt-sp-32 border-t border-line pt-sp-32">
              <div className="flex items-baseline gap-sp-16"><span className="text-xl text-accent" aria-hidden>{s.number}</span><h2 id={`h${s.number}`} className="text-xl font-normal uppercase tracking-heading text-brand">{s.title}</h2></div>
              <ol className="mt-sp-20 grid gap-x-sp-48 gap-y-sp-20 lg:grid-cols-2">
                {s.clauses.map((c) => (
                  <li key={c.number} className="grid grid-cols-[40px_1fr] gap-sp-10 lg:grid-cols-[52px_1fr]"><span className="text-[15px] text-accent">{c.number}</span><p className="text-[15px] leading-[1.85] text-ink-2">{c.text}</p></li>
                ))}
              </ol>
            </section>
          ))}
          <p className="mt-sp-64 text-sm text-ink-2">Questions about these Terms? <Link href="/pages/contact" className="underline">Contact us</Link>.</p>
        </article>
      </div>
    </>
  );
}

export function PlaceholderLegal({ title }: { title: string }) {
  return (
    <>
      <div className="bg-surface-muted px-margin py-sp-48"><h1 className="text-[44px] font-normal uppercase tracking-heading text-brand max-md:text-[32px]">{title}</h1><span aria-hidden className="mt-sp-16 block h-sp-2 w-14 bg-gold" /></div>
      {/* TODO(content): wire this page to content/*.json once the approved policy text is supplied. */}
      <p className="mx-auto max-w-[760px] px-margin py-sp-64 text-md leading-body text-ink-2">The approved text for this page has not been supplied yet.</p>
    </>
  );
}
