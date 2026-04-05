"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-primary)]">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 40%, #E8A838 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 20%, #E8A83830 0%, transparent 50%), radial-gradient(ellipse 50% 50% at 60% 80%, #2D2D2D 0%, transparent 60%)",
          }}
        />
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Floating geometric shapes */}
        <div
          className="absolute top-[15%] right-[10%] w-72 h-72 border border-[var(--color-accent)]/20 rounded-full"
          style={{ animation: "float 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[20%] left-[5%] w-48 h-48 border border-white/10 rotate-45"
          style={{ animation: "float-slow 10s ease-in-out infinite" }}
        />
        <div
          className="absolute top-[60%] right-[25%] w-24 h-24 bg-[var(--color-accent)]/10 rounded-full blur-xl"
          style={{ animation: "float 12s ease-in-out infinite" }}
        />
        <div
          className="absolute top-[30%] left-[15%] w-16 h-16 border border-[var(--color-accent)]/15 rotate-12"
          style={{ animation: "float-slow 9s ease-in-out infinite" }}
        />
        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent origin-top-right -rotate-[25deg]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1
          className="text-white font-bold leading-[1.05] tracking-[-0.04em] mb-8"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            animation: "fade-in-up 1s ease-out forwards",
          }}
        >
          Body By{" "}
          <span className="text-[var(--color-accent)]">Ester</span>
        </h1>
        <p
          className="text-white/90 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12"
          style={{
            fontFamily: "var(--font-inter)",
            animation: "fade-in-up 1s ease-out 0.3s both",
          }}
        >
          Hayalinizdeki vücuda ulaşmanız için kişiye özel antrenman programları.
          Los Angeles&apos;ın kalbinde profesyonel rehberlik.
        </p>
        <div
          style={{ animation: "fade-in-up 1s ease-out 0.6s both" }}
        >
          <a
            href="#iletisim"
            className="inline-block bg-[var(--color-accent)] text-[var(--color-primary)] text-sm uppercase tracking-[0.15em] font-medium rounded-full px-10 py-4 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Ücretsiz Danışmanlık
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          style={{ animation: "fade-in-up 1s ease-out 1s both" }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
