"use client";

import Image from "next/image";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 2400, suffix: "+", label: "구독 회원" },
  { value: 18, suffix: "개국", label: "원두 산지" },
  { value: 48, suffix: "h", label: "배송 기준" },
  { value: 4.9, suffix: "", label: "평균 평점", decimal: true },
];

function Counter({ to, suffix, decimal }: { to: number; suffix: string; decimal?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const c = animate(0, to, {
          duration: 2,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (v) => setCount(decimal ? Math.round(v * 10) / 10 : Math.round(v)),
        });
        return () => c.stop();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, decimal]);
  return <span ref={ref}>{decimal ? count.toFixed(1) : count.toLocaleString()}{suffix}</span>;
}

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={sectionRef} id="story" className="bg-[#F7F0E6] overflow-hidden">
      <div className="grid md:grid-cols-[1fr_42%] min-h-screen">

        {/* ── 왼쪽: 텍스트 영역 ── */}
        <div className="flex flex-col justify-between px-10 md:px-16 py-20">

          {/* 상단 */}
          <div>
            {/* 챕터 번호 */}
            <motion.p
              className="text-[#C8853A] text-[11px] tracking-[0.35em] uppercase mb-16"
              initial={{ opacity: 0, y: -10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              Chapter 01 &nbsp;/&nbsp; 우리의 이야기
            </motion.p>

            {/* 헤딩 — 단어마다 크기가 다름 */}
            <div className="mb-12 leading-none">
              <div className="overflow-hidden">
                <motion.p
                  className="text-[4rem] md:text-[5.5rem] font-bold text-[#2C1810] leading-[0.9]"
                  initial={{ y: 80 }}
                  animate={isInView ? { y: 0 } : {}}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  커피
                </motion.p>
              </div>
              <div className="overflow-hidden flex items-baseline gap-4">
                <motion.p
                  className="text-[1.4rem] font-normal text-[#C8853A] tracking-widest"
                  initial={{ y: 40, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  한 잔에 담긴
                </motion.p>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  className="text-[4rem] md:text-[5.5rem] font-bold text-[#2C1810] leading-[0.9]"
                  initial={{ y: 80 }}
                  animate={isInView ? { y: 0 } : {}}
                  transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  여정
                </motion.p>
              </div>
            </div>

            {/* 본문 — 2단 컬럼 */}
            <motion.div
              className="text-[#7A5040] text-[13.5px] leading-[2] space-y-4 max-w-lg"
              style={{ columns: "2", columnGap: "2rem" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p style={{ breakInside: "avoid" }}>
                Brewly는 커피를 단순한 음료가 아닌, 하나의 경험으로 바라봅니다. 2021년, 세 명의 바리스타가
                {" "}<strong className="text-[#2C1810] font-semibold">최고의 원두를 가장 신선하게</strong>{" "}
                전한다는 목표 하나로 시작했습니다.
              </p>
              <p style={{ breakInside: "avoid" }}>
                에티오피아 고산지대부터 콜롬비아 커피 벨트까지, 큐레이터가 직접 발로 뛰어 엄선한
                스페셜티 원두만을 다룹니다. 농장과 당신의 컵 사이의{" "}
                <strong className="text-[#2C1810] font-semibold">진짜 이야기</strong>를 전합니다.
              </p>
              <p style={{ breakInside: "avoid" }}>
                매주 화요일, 로스팅 후 48시간 이내 배송되는 원두는 그 어떤 카페에서도 맛볼 수 없는
                신선함을 선사합니다.
              </p>
            </motion.div>
          </div>

          {/* 하단: 스탯 줄 */}
          <div>
            <motion.div
              className="w-full h-px bg-[#2C1810]/10 mb-8"
              initial={{ scaleX: 0, originX: "left" }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="flex gap-10">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[2rem] font-bold text-[#2C1810] leading-none tabular-nums">
                    <Counter to={s.value} suffix={s.suffix} decimal={s.decimal} />
                  </p>
                  <p className="text-[10px] text-[#C8853A] tracking-[0.2em] uppercase mt-1.5">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 오른쪽: 풀블리드 이미지 ── */}
        <div className="relative overflow-hidden hidden md:block">
          {/* 연도 레이블 */}
          <motion.div
            className="absolute top-10 left-0 z-10 bg-[#F7F0E6] px-5 py-2"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <p className="text-[10px] text-[#C8853A] tracking-[0.3em] uppercase">Est. 2021</p>
          </motion.div>

          {/* 인용구 레이블 */}
          <motion.div
            className="absolute bottom-10 left-0 z-10 bg-[#F7F0E6] px-5 py-3 max-w-[220px]"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <p className="text-[#D4A96A] text-sm italic leading-relaxed">&ldquo;Every cup tells a story&rdquo;</p>
          </motion.div>

          {/* 이미지 */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="absolute inset-[-60px]" style={{ y: imgY }}>
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=90"
                alt="커피"
                fill
                className="object-cover"
                sizes="42vw"
              />
            </motion.div>
          </motion.div>

          {/* 이미지 위 얇은 왼쪽 선 */}
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-px bg-[#F7F0E6]/60 z-10"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          />
        </div>
      </div>
    </section>
  );
}
