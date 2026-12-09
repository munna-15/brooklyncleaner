import Placeholder from "./Placeholder";

/** Dark opening band shared by every inner page (the header floats over it).
 *  One smart height for all pages: it scales with the screen (480px on phones, up to 560px on tall desktops)
 *  and the text sits at the bottom, so Services, Our work, About, FAQ, Contact and Book always match.
 *  Pass `image` (file name without extension) to use a specific photo from public/images/. */
export default function PageHero({
  title,
  sub,
  image,
  eyebrow,
}: {
  title: string;
  sub?: string;
  image?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[clamp(480px,58svh,560px)] items-end overflow-hidden bg-ink pb-14 pt-40 text-white md:pb-20 md:pt-44">
      <Placeholder
        file={image ?? "hero-page"}
        fallbackFile={image ? "hero-page" : undefined}
        tone="dark"
        corner
        name={title}
        size="1920x700px"
        ratio=""
        className="!absolute inset-0 -z-10 !h-full !rounded-none"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/55 to-ink/25"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/50 via-transparent to-ink/40"
        aria-hidden
      />
      <div className="wrap w-full">
        {eyebrow && <p className="eyebrow rise !text-accent">{eyebrow}</p>}
        <h1 className="rise max-w-4xl font-display text-[clamp(2.25rem,5.4vw,4rem)] font-light leading-[1.04] tracking-tight [text-shadow:0_2px_24px_rgba(10,27,42,.45)]">
          {title}
        </h1>
        {sub && (
          <p
            className="rise mt-5 max-w-xl text-base text-white/90 [text-shadow:0_1px_14px_rgba(10,27,42,.5)] md:text-lg"
            style={{ animationDelay: ".15s" }}
          >
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
