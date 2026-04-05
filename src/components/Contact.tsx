"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section
      id="iletisim"
      className="py-28 lg:py-36 bg-[var(--color-surface)]"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Contact info + form */}
          <div>
            <div className="reveal">
              <span className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-accent)]">
                İletişim
              </span>
              <h2
                className="mt-4 font-semibold tracking-[-0.02em] text-[var(--color-primary)] leading-tight"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                }}
              >
                Hemen Bizimle
                <br />
                İletişime Geçin
              </h2>
            </div>

            {/* Info items */}
            <div className="mt-10 space-y-6 reveal reveal-delay-1">
              <a
                href="tel:+13103349737"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--color-accent)]/20">
                  <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Telefon</p>
                  <p className="font-medium text-[var(--color-primary)]">+1 (310) 334-9737</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Adres</p>
                  <p className="font-medium text-[var(--color-primary)]">
                    415 1/4 N Larchmont Blvd
                    <br />
                    Los Angeles, CA 90004
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=415+1/4+N+Larchmont+Blvd+Los+Angeles+CA+90004"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-accent)] font-medium text-sm hover:underline"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Contact form */}
            <form className="mt-12 space-y-5 reveal reveal-delay-2" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 rounded-xl bg-white border border-neutral-200 text-[var(--color-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-5 py-3.5 rounded-xl bg-white border border-neutral-200 text-[var(--color-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <textarea
                  placeholder="Mesajınız"
                  rows={4}
                  className="w-full px-5 py-3.5 rounded-xl bg-white border border-neutral-200 text-[var(--color-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right: Map + business info */}
          <div className="reveal reveal-delay-1 flex flex-col gap-6">
            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-[var(--color-accent)]/20 flex-1 min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.8!2d-118.3235!3d34.0755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b8d3b3b3b3b3%3A0x0!2s415+N+Larchmont+Blvd%2C+Los+Angeles%2C+CA+90004!5e0!3m2!1str!2sus!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Body By Ester Konum"
              />
            </div>

            {/* Business hours card */}
            <div className="rounded-2xl bg-[var(--color-primary)] border border-[var(--color-accent)]/20 p-8">
              <h3
                className="text-white font-semibold text-lg"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Body By Ester
              </h3>
              <p className="text-white/50 text-sm mt-1">
                415 1/4 N Larchmont Blvd, Los Angeles, CA 90004
              </p>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-[var(--color-accent)] text-xs uppercase tracking-[0.15em] font-medium mb-4">
                  Çalışma Saatleri
                </p>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Pazartesi – Cuma</span>
                    <span className="text-white font-medium">06:00 – 21:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Cumartesi</span>
                    <span className="text-white font-medium">08:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Pazar</span>
                    <span className="text-white font-medium">10:00 – 16:00</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <a
                  href="https://maps.google.com/?q=415+1/4+N+Larchmont+Blvd+Los+Angeles+CA+90004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.1em] font-medium rounded-full px-6 py-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  Yol Tarifi Al
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
