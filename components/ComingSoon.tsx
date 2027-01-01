import type { Locale } from "@/lib/locale";

export default function ComingSoon({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center bg-[#1f1e1e] px-6 text-center text-beige"
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="flex flex-col items-center">
        <img
          src="/images/brand/quick-era-logo-light.png"
          alt="Quick Era Developments"
          width={1406}
          height={385}
          className="h-10 w-auto opacity-90 sm:h-12"
        />

        <img
          src="/images/brand/star-roots.svg"
          alt=""
          aria-hidden
          width={148}
          height={148}
          className="mt-12 h-16 w-16 animate-spin sm:h-20 sm:w-20"
          style={{
            animationDuration: "2.4s",
            filter: "invert(1) drop-shadow(0 0 10px rgba(255,255,255,0.55))",
          }}
        />

        <h1 className="mt-8 font-display text-[2.6rem] leading-[1.1] text-beige sm:text-[3.4rem]">
          {isArabic ? "قريباً" : "Coming Soon"}
        </h1>

        <p
          className={`mt-4 text-beige/55 ${isArabic ? "text-[1.05rem]" : "text-[0.95rem] uppercase tracking-[0.24em]"}`}
          style={{ fontFamily: isArabic ? '"Butler", Georgia, serif' : '"Times New Roman", Times, "Liberation Serif", "Baghdad", "Neo Sans Arabic", Tahoma, sans-serif' }}
        >
          {isArabic ? "Coming Soon" : "قريباً"}
        </p>
      </div>
    </main>
  );
}
