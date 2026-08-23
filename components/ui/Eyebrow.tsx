type Props = {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export default function Eyebrow({ children, tone = "dark", className = "" }: Props) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] ${
        tone === "dark" ? "text-clay" : "text-gold"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-10 ${tone === "dark" ? "bg-gold-deep/70" : "bg-gold/80"}`}
      />
      {children}
    </p>
  );
}
