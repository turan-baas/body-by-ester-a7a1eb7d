"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Birebir Kişisel Antrenman",
    description:
      "Tamamen size özel tasarlanan antrenman programları ile hedeflerinize en kısa sürede ulaşın. Her seans, fiziksel durumunuza ve gelişiminize göre özenle planlanır.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    title: "Beslenme Danışmanlığı",
    description:
      "Antrenmanlarınızı destekleyen, yaşam tarzınıza uygun beslenme planları oluşturuyoruz. Doğru beslenme, güçlü bir vücudun temelidir.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Online Antrenman Programı",
    description:
      "Nerede olursanız olun, profesyonel rehberlik altında çalışın. Video görüşmeli seanslar ve haftalık takip ile motivasyonunuzu her zaman yüksek tutun.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25z" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useScrollReveal();

  return (
    <section
      id="hizmetler"
      className="py-28 lg:py-36 bg-[var(--color-surface)]"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)]">
            Hizmetlerimiz
          </span>
          <h2
            className="mt-4 font-semibold tracking-[-0.02em] text-[var(--color-primary)] leading-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
            }}
          >
            Dönüşümünüz İçin
            <br />
            Profesyonel Çözümler
          </h2>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group bg-white rounded-2xl border border-neutral-200 p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/40`}
            >
              <div className="text-[var(--color-accent)] mb-6">
                {service.icon}
              </div>
              <h3
                className="text-lg font-semibold text-[var(--color-primary)] mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {service.title}
              </h3>
              <p className="text-[var(--color-text-muted)] leading-[1.8]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 reveal">
          <a
            href="#iletisim"
            className="inline-block bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
          >
            Hemen Başlayın
          </a>
        </div>
      </div>
    </section>
  );
}
