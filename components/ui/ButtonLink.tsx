import { assets } from "@/lib/assets";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "gold" | "outline-dark" | "outline-light";
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[12px] font-bold uppercase tracking-[0.22em] transition-all duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<NonNullable<Props["variant"]>, string> = {
  solid: "bg-espresso text-ivory hover:bg-clay",
  gold: "bg-gold text-espresso hover:bg-gold-light",
  "outline-dark":
    "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
  "outline-light":
    "border border-ivory/40 text-ivory hover:border-gold hover:text-gold",
};

export default function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
  ariaLabel,
  onClick,
}: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={assets.logo}
      alt="BAOBÁ"
      className={className}
      width={1254}
      height={1254}
    />
  );
}
