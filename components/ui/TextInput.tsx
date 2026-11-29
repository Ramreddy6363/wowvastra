import { AlertCircle } from "lucide-react";
import { forwardRef, useId, type InputHTMLAttributes } from "react";

type Props = { label: string; helper?: string; error?: string; hideLabel?: boolean } & InputHTMLAttributes<HTMLInputElement>;

export const TextInput = forwardRef<HTMLInputElement, Props>(function TextInput({ label, helper, error, hideLabel, id, className = "", ...rest }, ref) {
  const auto = useId();
  const fid = id ?? auto;
  const desc = error ? `${fid}-err` : helper ? `${fid}-help` : undefined;
  return (
    <div className="flex min-w-0 flex-col gap-sp-5">
      <label htmlFor={fid} className={hideLabel ? "sr-only" : "text-sm uppercase tracking-label text-brand"}>{label}</label>
      <input ref={ref} id={fid} placeholder={hideLabel ? label : rest.placeholder} aria-invalid={!!error || undefined} aria-describedby={desc} {...rest}
        className={`h-control border bg-surface px-sp-16 text-lg text-ink transition-colors active:duration-100 placeholder:text-disabled hover:border-line-strong focus:border-2 focus:border-line-strong focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-off disabled:text-disabled ${error ? "border-danger bg-danger-bg" : "border-line-2"} ${className}`} />
      {error ? <p id={`${fid}-err`} role="alert" className="flex items-center gap-sp-5 text-sm text-danger"><AlertCircle aria-hidden className="size-4 shrink-0" />{error}</p>
        : helper ? <p id={`${fid}-help`} className="text-sm text-ink-2">{helper}</p> : null}
    </div>
  );
});
