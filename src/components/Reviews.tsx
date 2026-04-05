"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Ester ile çalışmaya başladıktan sonra hayatım tamamen değişti. Sadece fiziksel olarak değil, mental olarak da çok daha güçlü hissediyorum. Her seans benim için özel tasarlanıyor.",
    name: "Ayşe K.",
    source: "Google Yorumu",
  },
  {
    text: "Los Angeles'ta birçok antrenör denedim ama Ester gerçekten farklı. Profesyonelliği, bilgisi ve motivasyonu ile hedeflerime ulaşmamı sağladı. Kesinlikle tavsiye ederim!",
    name: "Mehmet D.",
    source: "Google Yorumu",
  },
  {
    text: "Beslenme danışmanlığı ve antrenman programının birleşimi mükemmel sonuçlar verdi. Üç ayda kendimi bambaşka biri gibi hissediyorum. Ester'e minnettarım.",
    name: "Elif S.",
    source: "Google Yorumu",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-[var(--color-accent)]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="yorumlar" className="py-28 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating display */}
        <div className="text-center reveal">
          <span className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)]">
            Müşteri Yorumları
          </span>
          <div
            className="mt-6 text-[6rem] font-bold leading-none text-[var(--color-primary)]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            5
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-7 h-7 text-[var(--color-accent)]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="mt-3 text-[var(--color-text-muted)] text-sm">
            Mükemmel puan · Google Değerlendirmesi
          </p>
          <p className="mt-4 text-[var(--color-text-muted)] text-base max-w-xl mx-auto leading-relaxed">
            Müşterilerimizin deneyimlerini kendi sözleriyle okuyun
          </p>
        </div>

        {/* Review cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Quote mark */}
              <div
                className="absolute top-6 right-8 text-6xl leading-none text-[var(--color-accent)]/20 font-bold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;
              </div>
              <p className="text-[var(--color-text-muted)] italic leading-[1.8] relative z-10">
                {review.text}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[var(--color-primary)] text-sm">
                    {review.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    {review.source}
                  </p>
                </div>
                <Stars />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
