"use client";

import { Button } from "@/components/ui/button";
import Magnet from "@/Animations/Magnet/Magnet";
import { ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";

const FinalCtaSection = () => {
  const router = useRouter();
  return (
    // القسم يلتصق أعلى الشاشة
    // z-0 يجعله خلف الفوتر (z-10)
    <section className="sticky top-0 z-0 min-h-[90vh] md:min-h-screen">
      {/* خلفية القسم */}
      <div className="absolute inset-0 bg-[var(--muted)] dark:bg-[var(--background)] transition-colors duration-300" />

      {/* التوهج الذهبي (للوضع الداكن فقط) */}
      <div
        className="absolute inset-0 z-0 opacity-0 dark:opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(212,184,123,0.15) 0%, rgba(212,184,123,0) 50%)",
        }}
      />

      {/* المحتوى */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen p-8 text-center">
        <div className="max-w-3xl">
          {/* هذا هو النص الذي أرسلته */}
          <h2
            className="text-4xl md:text-6xl font-bold 
                       text-transparent bg-clip-text 
                       bg-gradient-to-br from-[var(--foreground)] to-[var(--foreground)]/70
                       dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] leading-normal md:leading-normal"
            style={{ textWrap: "balance" }}
          >
            ابدأ النمو الواعي.
          </h2>
          <p
            className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 max-w-xl mx-auto"
            style={{ textWrap: "balance" }}
          >
            ابدأ بخطوة صغيرة تغيّر طريقة عملك. جلسة تقييم مجانية — نحلل أرقامك،
            نكشف الفرص، ونرسم طريق النمو.
          </p>

          {/* زر CTA مغناطيسي كبير */}
          <div className="mt-12 flex justify-center">
            <Magnet padding={120} disabled={false} magnetStrength={18}>
              <div className="relative group w-full sm:w-auto">
                <span className="absolute -inset-0.5 rounded-full blur-lg bg-[var(--brand-primary)]/40 opacity-70 group-hover:opacity-100 transition duration-300" />
                <Button
                  size="lg"
                  className="relative z-10 rounded-full px-10 py-8 text-lg
                             bg-[var(--brand-primary)] text-[var(--brand-dark)] font-bold
                             hover:bg-[var(--brand-accent)]
                             shadow-xl shadow-[var(--brand-primary)]/20
                             transition-all duration-300"
                  data-action="open-reviews"
                  onClick={() => router.push("/evaluate?open=form")}
                >
                  ابدأ الآن، وكن من القلّة
                  <ArrowDown className="mr-2 h-5 w-5 inline-block animate-bounce" />
                </Button>
              </div>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
