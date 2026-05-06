"use client";

import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const BEANS = [
  {
    name: "에티오피아 예르가체페",
    origin: "Ethiopia · Yirgacheffe",
    country: "ETHIOPIA",
    roast: "라이트",
    roastLevel: 1,
    flavor: ["꽃향기", "복숭아", "자스민"],
    description: "아프리카 고산지대의 밝고 섬세한 스페셜티. 꽃향기와 베리류의 산미가 조화롭습니다.",
    image: "https://images.unsplash.com/photo-1572888195250-3037a59d3578?w=1400&q=85",
    altitude: "1,800–2,200m",
    process: "워시드",
    score: "91",
  },
  {
    name: "콜롬비아 후일라",
    origin: "Colombia · Huila",
    country: "COLOMBIA",
    roast: "미디엄",
    roastLevel: 2,
    flavor: ["캐러멜", "사과", "견과류"],
    description: "달콤한 캐러멜과 사과의 산미가 균형을 이루는 클래식한 스페셜티 원두입니다.",
    image: "https://images.unsplash.com/photo-1672015151052-d6fa87fc8aba?w=1400&q=85",
    altitude: "1,500–1,900m",
    process: "허니",
    score: "88",
  },
  {
    name: "과테말라 안티구아",
    origin: "Guatemala · Antigua",
    country: "GUATEMALA",
    roast: "미디엄 다크",
    roastLevel: 3,
    flavor: ["다크초콜릿", "브라운슈거", "스파이스"],
    description: "화산 토양에서 자란 풍부한 바디감의 원두. 진한 초콜릿과 스파이시한 여운이 매력적입니다.",
    image: "https://images.unsplash.com/photo-1650734837473-ed60a8f0c9b9?w=1400&q=85",
    altitude: "1,500–1,700m",
    process: "내추럴",
    score: "87",
  },
  {
    name: "케냐 AA",
    origin: "Kenya · Central",
    country: "KENYA",
    roast: "라이트 미디엄",
    roastLevel: 2,
    flavor: ["블랙커런트", "토마토", "와인"],
    description: "케냐 최고 등급의 AA 원두. 와인과 같은 복잡한 산미와 진한 과일향이 특징입니다.",
    image: "https://images.unsplash.com/photo-1535342604578-a175d3fc4f22?w=1400&q=85",
    altitude: "1,700–2,000m",
    process: "워시드",
    score: "90",
  },
];

export default function BeanLineup() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const isAnimating = useRef(false);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    let touchStartY = 0;

    const isCurrent = () => {
      const rect = sectionRef.current?.getBoundingClientRect();
      return rect ? Math.abs(rect.top) < 80 : false;
    };

    const advance = (dir: 1 | -1) => {
      const curr = activeRef.current;
      const next = curr + dir;
      if (next < 0 || next >= BEANS.length) return false;
      isAnimating.current = true;
      setActive(next);
      setTimeout(() => { isAnimating.current = false; }, 750);
      return true;
    };

    const handleWheel = (e: WheelEvent) => {
      if (!isCurrent()) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const curr = activeRef.current;
      const wouldBlock = dir === 1 ? curr < BEANS.length - 1 : curr > 0;
      if (wouldBlock) {
        e.preventDefault();
        if (!isAnimating.current) advance(dir);
      } else if (isAnimating.current) {
        // 마지막/첫 항목 전환 애니메이션 완료 전까지 페이지 스크롤 차단
        e.preventDefault();
      }
    };

    const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const handleTouchEnd = (e: TouchEvent) => {
      if (!isCurrent()) return;
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < 30) return;
      advance(delta > 0 ? 1 : -1);
    };

    document.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      document.removeEventListener("wheel", handleWheel);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const bean = BEANS[active];

  return (
    <section ref={sectionRef} id="beans" className="bg-[#0D0503] overflow-hidden">

      {/* 섹션 헤더 */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="h-px bg-[#C8853A]"
                initial={{ width: 0 }}
                animate={isInView ? { width: 28 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
              <span className="text-[#C8853A] text-[11px] tracking-[0.3em] uppercase">원두 라인업</span>
            </motion.div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              세계 최고의 산지에서
              <span className="block text-[#D4A96A]">직접 엄선한 원두</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-white/40 text-sm max-w-xs leading-relaxed md:text-right"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            SCA 기준 85점 이상의 원두만 취급합니다.<br />매달 새로운 스페셜티 원두가 큐레이션됩니다.
          </motion.p>
        </div>
      </div>

      {/* 메인 쇼케이스 */}
      <div className="relative w-full" style={{ height: "65vh", minHeight: 480 }}>

        {/* 배경 이미지 */}
        <AnimatePresence mode="sync">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={bean.image}
              alt={bean.origin}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* 그라디언트 오버레이 */}
        <div className="absolute inset-0 bg-linear-to-t from-[#0D0503] via-[#0D0503]/50 to-[#0D0503]/20" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0D0503]/60 via-transparent to-transparent" />

        {/* 국가명 대형 장식 텍스트 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`country-${active}`}
            className="absolute inset-0 flex items-center justify-end pr-8 pointer-events-none overflow-hidden"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[8rem] md:text-[12rem] font-bold text-white/6 leading-none tracking-tighter select-none">
              {bean.country}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* 왼쪽 세로 텍스트 */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3">
          <div className="w-px h-12 bg-white/15" />
          <AnimatePresence mode="wait">
            <motion.span
              key={`vert-${active}`}
              className="text-[9px] text-white/25 tracking-[0.25em] uppercase"
              style={{ writingMode: "vertical-rl" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {bean.origin}
            </motion.span>
          </AnimatePresence>
          <div className="w-px h-12 bg-white/15" />
        </div>

        {/* 콘텐츠 오버레이 */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-10">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${active}`}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* 왼쪽: 이름 + 설명 */}
                <div className="max-w-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] text-[#D4A96A] tracking-[0.2em] uppercase border border-[#D4A96A]/40 px-2.5 py-1 rounded-full">
                      {bean.roast}
                    </span>
                    <span className="text-white/30 text-xs">SCA {bean.score}pt</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                    {bean.name}
                  </h3>
                  <p className="text-white/55 text-sm leading-relaxed max-w-md">
                    {bean.description}
                  </p>
                </div>

                {/* 오른쪽: 플레이버 + 메타 */}
                <div className="flex flex-col gap-4 md:items-end">
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {bean.flavor.map((f, fi) => (
                      <motion.span
                        key={f}
                        className="text-xs text-white/75 bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: fi * 0.08 + 0.15 }}
                      >
                        {f}
                      </motion.span>
                    ))}
                  </div>
                  <div className="flex gap-6">
                    <div className="md:text-right">
                      <p className="text-[9px] text-white/25 tracking-widest uppercase mb-0.5">고도</p>
                      <p className="text-white/60 text-sm">{bean.altitude}</p>
                    </div>
                    <div className="md:text-right">
                      <p className="text-[9px] text-white/25 tracking-widest uppercase mb-0.5">가공</p>
                      <p className="text-white/60 text-sm">{bean.process}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 빈 셀렉터 */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-4 border-t border-white/10">
          {BEANS.map((b, i) => (
            <button
              key={b.name}
              onClick={() => setActive(i)}
              className="group relative text-left py-6 px-4 first:pl-0 last:pr-0"
            >
              {/* 활성 인디케이터 */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-[#C8853A]"
                initial={false}
                animate={{ scaleX: active === i ? 1 : 0, opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
              />

              <div className="flex items-start gap-3">
                {/* 썸네일 */}
                <div className="relative w-11 h-11 rounded-lg overflow-hidden shrink-0 mt-0.5">
                  <Image
                    src={b.image}
                    alt={b.name}
                    fill
                    className={`object-cover transition-all duration-500 ${
                      active === i ? "scale-110" : "brightness-50 group-hover:brightness-75"
                    }`}
                    sizes="44px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] text-[#C8853A]/50 tracking-widest uppercase mb-1">0{i + 1}</p>
                  <p className={`text-xs font-medium leading-tight truncate transition-colors duration-300 ${
                    active === i ? "text-white" : "text-white/35 group-hover:text-white/55"
                  }`}>
                    {b.name}
                  </p>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    {[1, 2, 3, 4].map((dot) => (
                      <div
                        key={dot}
                        className={`w-1 h-1 rounded-full transition-colors duration-300 ${
                          dot <= b.roastLevel
                            ? active === i ? "bg-[#C8853A]" : "bg-[#C8853A]/35"
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 max-w-6xl mx-auto pb-10 pt-3">
        <p className="text-white/15 text-xs">
          * 시즌에 따라 구성 원두가 달라질 수 있습니다.
        </p>
        <AnimatePresence mode="wait">
          {active < BEANS.length - 1 ? (
            <motion.div
              key="next"
              className="flex items-center gap-2 text-white/30 text-xs"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <span>스크롤하여 다음 원두</span>
              <motion.svg
                className="w-3 h-3"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </motion.div>
          ) : (
            <motion.div
              key="continue"
              className="flex items-center gap-2 text-[#C8853A]/50 text-xs"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>스크롤하여 계속</span>
              <motion.svg
                className="w-3 h-3"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
