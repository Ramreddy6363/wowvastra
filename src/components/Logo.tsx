export function Logo({ className = '' }: { className?: string }) {
  return <span role="img" aria-label="Wow Vastra" className={`block bg-[url(/images/logo.png)] bg-[length:170%] bg-[position:52%_40%] ${className}`} />
}
