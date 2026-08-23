import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
};

export default function PageHero({ eyebrow, title, lead, tone = "dark" }: Props) {
  const lines = title.split("\n");
  return (
    <section
      className={`${
        tone === "dark" ? "bg-ivory text-espresso" : "bg-night text-ivory"
      } py-24 sm:py-28`}
    >
      <div className="container-x">
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <h1
            className={`mt-6 font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[1.0] ${
              tone === "dark" ? "" : ""
            }`}
          >
            {lines.map((line, i) => (
              <span key={i} className={i > 0 ? "block italic" : "block"}>
                {line}
              </span>
            ))}
          </h1>
          {lead && (
            <p
              className={`mt-8 max-w-2xl text-base leading-relaxed sm:text-lg ${
                tone === "dark" ? "text-espresso/70" : "text-ivory/75"
              }`}
            >
              {lead}
            </p>
          )}
          <span
            aria-hidden="true"
            className="hairline-gold mt-12 block h-px w-full max-w-md"
          />
        </Reveal>
      </div>
    </section>
  );
}
