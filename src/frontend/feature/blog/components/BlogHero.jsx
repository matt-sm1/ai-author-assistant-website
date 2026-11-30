import Image from "next/image";
import { blogHeroContent } from "@/content/blog/hero";
import { integrationImages } from "@/content/media";
import { Button } from "@/components/ui";

export default function BlogHero({ content = blogHeroContent } = {}) {
  const buttonLabel = content.buttonLabel ?? "Get In Touch";
  const buttonHref = content.buttonHref ?? "/blogs";
  const ratingLabel = content.ratingLabel ?? "Rated by 2k+ users";

  return (
    <section
      id="blogs-hero"
      className="relative overflow-hidden border-b border-[var(--theme-border-subtle)] bg-[var(--theme-background-soft)]"
    >
      <Image
        src={integrationImages.heroBg}
        alt=""
        aria-hidden="true"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="pointer-events-none absolute inset-0 object-cover object-top [mask-image:linear-gradient(to_bottom,black_0,black_calc(100%-140px),transparent_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[140px] bg-gradient-to-b from-transparent from-70% to-[var(--theme-background)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1344px] flex-col items-center border-x-[0.8px] border-white/40 px-5 pb-24 pt-32 text-center sm:px-8 sm:pb-28 sm:pt-40 lg:px-10 lg:pb-28 lg:pt-44">
        <div className="relative mx-auto w-full max-w-[900px]">
          <span
            data-reveal-step="badge"
            className="mx-auto inline-flex items-center gap-2 rounded-[30px] bg-gradient-to-b from-white from-[60%] to-[var(--theme-purple-wash)] px-4 py-3 font-sans text-base font-medium leading-[24.8px] text-[var(--theme-purple-brand)] shadow-[inset_-4px_-4px_4px_0_rgba(184,33,234,0.08),inset_4px_4px_9px_0_rgba(61,61,61,0.1)]"
          >
            <span aria-hidden="true">✨</span>
            {content.badge}
          </span>

          {content.robotImage ? (
            <Image
              src={content.robotImage}
              alt={content.robotAlt || "AuthorBot robot icon"}
              width={160}
              height={160}
              sizes="90px"
              data-bounce
              className="absolute -right-2 -top-6 hidden h-[90px] w-[90px] object-contain sm:-right-10 sm:block lg:-right-24"
            />
          ) : null}

          <h1
            data-reveal-step="heading"
            className="mt-5 font-display text-[26px] font-bold leading-8 text-heading sm:text-4xl sm:leading-[46px] md:text-[56px] md:leading-[70px]"
          >
            <span className="block">{content.headingLine1}</span>
            <span className="block">{content.headingLine2}</span>
          </h1>

          <p
            data-reveal-step="paragraph"
            className="mx-auto mt-4 min-h-[3.1em] max-w-[672px] font-sans text-[14px] leading-[1.55] text-copy sm:min-h-[3.2em] sm:text-[16px] sm:leading-[1.6]"
          >
            {content.description}
          </p>

          <div
            data-reveal-step="action"
            className="mt-8 flex flex-col items-center gap-8"
          >
            <Button href={buttonHref}>{buttonLabel}</Button>

            <div className="flex items-center justify-center gap-3">
              <div className="flex items-start" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="18"
                    height="17"
                    viewBox="0 0 18 17"
                    fill="none"
                    className="h-[17px] w-[18px]"
                  >
                    <path
                      d="M9.05972 13.0318L3.86081 16.2071L5.27419 10.2811L0.648438 6.3187L6.72029 5.83224L9.05972 0.207031L11.3992 5.83224L17.4719 6.3187L12.8453 10.2811L14.2586 16.2071L9.05972 13.0318Z"
                      fill="#B821EA"
                    />
                  </svg>
                ))}
              </div>
              <p className="font-sans text-base font-medium leading-[24.8px] text-copy">
                {ratingLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}