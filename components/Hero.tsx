import Image from "next/image";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-end overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=85"
        alt="스페셜티 원두"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#0D0503] via-[#0D0503]/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-[#0D0503]/80 via-[#0D0503]/20 to-transparent" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-20">
        <div className="max-w-2xl">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C8853A] animate-pulse" />
              <span className="text-[#D4A96A] text-xs tracking-widest uppercase font-medium">
                스페셜티 원두 정기 구독
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white leading-[1.15] mb-5" style={{ fontFamily: "var(--font-korean-serif)" }}>
              매주 화요일,
              <span className="block text-[#D4A96A]">갓 볶은 원두를</span>
              <span className="block">집 앞으로.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.35}>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              전 세계 최고의 산지에서 엄선한 스페셜티 원두를 로스팅 후 48시간 이내 배송합니다.
            </p>
          </FadeIn>

          <FadeIn delay={0.45}>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#subscribe"
                className="inline-flex items-center justify-center bg-[#C8853A] hover:bg-[#D4A96A] text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-[#C8853A]/40"
              >
                구독 시작하기
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#beans"
                className="inline-flex items-center justify-center border border-white/30 text-white hover:border-white/60 hover:bg-white/10 font-medium px-7 py-3.5 rounded-full transition-all backdrop-blur-sm"
              >
                원두 둘러보기
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.55}>
            <div className="mt-10 flex items-center gap-5">
              <div className="flex -space-x-2">
                {["#C8853A", "#6B3A2A", "#4A2C2A", "#D4A96A"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#0D0503] flex items-center justify-center text-xs text-white font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {["김", "이", "박", "최"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 text-[#C8853A]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-white/50 text-xs">2,400명이 매주 화요일을 기다립니다</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 flex flex-col items-center gap-2 text-white/30">
        <div className="w-px h-10 bg-linear-to-b from-transparent to-white/30" />
        <span className="text-[10px] tracking-widest uppercase rotate-90 origin-center translate-y-4">scroll</span>
      </div>
    </section>
  );
}
