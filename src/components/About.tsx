"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text */}
          <div className="lg:col-span-3">
            <div className="reveal">
              <span className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)]">
                Hakkımızda
              </span>
              <h2
                className="mt-4 font-semibold tracking-[-0.02em] text-[var(--color-primary)] leading-tight"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                }}
              >
                Güçlü Bir Vücut,
                <br />
                Güçlü Bir Yaşam
              </h2>
            </div>
            <div className="reveal reveal-delay-1 mt-8 space-y-6">
              <p className="text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
                Los Angeles&apos;ın en sevilen mahallelerinden biri olan Larchmont
                Bölgesi&apos;nde bulunan Body By Ester, kişiye özel antrenman
                programlarıyla hayatınızı dönüştürmeye adanmış bir fitness
                stüdyosudur. Kurucumuz Ester, on yılı aşkın deneyimiyle her
                müşterisine bireysel bir yaklaşım sunmaktadır.
              </p>
              <p className="text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
                Amacımız yalnızca fiziksel değişim değil, sürdürülebilir bir
                yaşam tarzı oluşturmaktır. Her antrenman seansı, bilimsel
                temellere dayanan ve kişisel hedeflerinize uygun olarak
                tasarlanır. İster kilo vermek, ister kas geliştirmek, ister
                genel sağlığınızı iyileştirmek isteyin — size özel bir plan
                oluşturuyoruz.
              </p>
              <p className="text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
                Larchmont&apos;un sıcak ve samimi atmosferinde, kendinizi evinizde
                hissedeceğiniz bir ortamda çalışmanın keyfini yaşayın. Body By
                Ester sadece bir spor salonu değil, bir dönüşüm yolculuğudur.
              </p>
            </div>
          </div>

          {/* Decorative element */}
          <div className="lg:col-span-2 reveal reveal-delay-2">
            <div className="relative aspect-square max-w-sm mx-auto">
              {/* Background shape */}
              <div className="absolute inset-4 bg-[var(--color-surface)] rounded-3xl rotate-3" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-sm border border-neutral-100 flex flex-col items-center justify-center p-10">
                {/* Large quote mark */}
                <div
                  className="text-[8rem] leading-none text-[var(--color-accent)]/20 font-bold"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  &ldquo;
                </div>
                <div
                  className="text-7xl font-bold text-[var(--color-primary)] -mt-8"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  5.0
                </div>
                <div className="flex gap-1.5 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-sm text-[var(--color-text-muted)] font-medium">
                  Google Değerlendirmesi
                </p>
              </div>
              {/* Decorative accent shapes */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[var(--color-accent)]/10 rounded-full" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-2 border-[var(--color-accent)]/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
