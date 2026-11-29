import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-sp-20 px-margin py-sp-96 text-center">
      <p className="text-xs uppercase tracking-button text-ink-2">Error 404</p>
      <h1 className="text-h1 font-normal uppercase tracking-heading text-brand">Page not found</h1>
      <p className="max-w-[440px] text-md text-ink-2">The page you are looking for has moved or no longer exists. Browse our collections or return to the home page.</p>
      <div className="flex flex-wrap justify-center gap-sp-10"><Button href="/">Back to home</Button><Button href="/collections/lehengas" variant="outline">Shop lehengas</Button></div>
    </div>
  );
}
