import Image from "next/image";
import { homeImages, integrationImages } from "@/content/media";
import { blogHeroContent } from "@/content/blog/hero";

export default function BlogHero({ content = blogHeroContent } = {}) {
  return (
    <section
      id="blogs-hero"
      className="relative min-h-[28rem] overflow-hidden bg-[var(--theme-background-soft)] sm:min-h-[32rem] lg:min-h-[36rem]"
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

      <Image
        src={homeImages.heroBottom}
        alt=""
        aria-hidden="true"
        width={1920}
        height={200}
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-auto w-full"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1344px] flex-col items-center border-x-[0.8px] border-white/40 px-5 pb-52 pt-32 text-center sm:px-8 sm:pb-60 sm:pt-40 lg:px-10 lg:pb-64 lg:pt-44">
        <div className="relative mx-auto w-full max-w-[900px]">
          <span
            data-reveal-step="badge"
            className="mx-auto inline-flex items-center rounded-[30px] bg-gradient-to-b from-white from-[60%] to-[var(--theme-purple-wash)] px-3 py-3 font-sans text-base font-medium leading-[24.8px] text-[var(--theme-purple-brand)] shadow-[inset_-4px_-4px_4px_0_rgba(184,33,234,0.08),inset_4px_4px_9px_0_rgba(61,61,61,0.1)]"
          >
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
            <span className="mx-auto block max-w-[900px]">
              {content.headingLine1}
            </span>
            <span className="block">{content.headingLine2}</span>
          </h1>

          <p
            data-reveal-step="paragraph"
            className="mx-auto mt-4 max-w-[600px] font-sans text-[14px] font-normal leading-[1.55] tracking-normal text-copy sm:text-[16px] sm:leading-[1.6]"
          >
            {content.description}
          </p>

          <div aria-hidden className="h-16 w-full sm:h-24 lg:h-28" />
        </div>
      </div>
    </section>
  );
}