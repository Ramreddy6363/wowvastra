import Link from "next/link";
import { AlertCircle, Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "glass" | "light";
const variants: Record<Variant, string> = {
  primary: "bg-surface-inverse text-on-dark hover:bg-brand active:bg-ink disabled:bg-off disabled:text-disabled",
  secondary: "bg-surface-muted text-ink hover:bg-surface-strong active:bg-pressed disabled:bg-off disabled:text-disabled",
  outline: "border border-line-strong bg-transparent text-ink hover:bg-hover active:bg-pressed disabled:border-line disabled:text-disabled",
  ghost: "bg-transparent text-ink hover:bg-hover active:bg-pressed disabled:text-disabled",
  glass: "bg-black/70 text-on-dark backdrop-blur-sm hover:bg-black/80 active:bg-black/90 disabled:opacity-50",
  light: "bg-surface-muted text-ink hover:bg-surface-strong active:bg-pressed disabled:opacity-50",
};
export const buttonBase = "inline-flex h-control items-center justify-center gap-sp-10 px-sp-32 text-xs uppercase tracking-button transition-colors active:duration-100 disabled:cursor-not-allowed";

type Props = { variant?: Variant; loading?: boolean; error?: string; block?: boolean; href?: string; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function Button({ variant = "primary", loading, error, block, href, children, className = "", disabled, onClick, ...rest }: Props) {
  const cls = `${buttonBase} ${variants[variant]} ${block ? "w-full" : ""} ${className}`;
  if (href && !disabled) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <span className={block ? "block" : "inline-block"}>
      <button {...rest} disabled={disabled || loading} aria-busy={loading || undefined} onClick={loading ? undefined : onClick} className={cls}>
        {loading && <Loader2 aria-hidden className="size-4 animate-spin-slow" />}
        {children}
      </button>
      {error && <span role="alert" className="mt-sp-5 flex items-center gap-sp-5 text-xs normal-case tracking-body text-danger"><AlertCircle aria-hidden className="size-4" />{error}</span>}
    </span>
  );
}
