"use client";

import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const COFFEE_VIDEOS = [
  "https://assets.mixkit.co/videos/810/810-720.mp4",
  "https://assets.mixkit.co/videos/43941/43941-720.mp4",
  "https://assets.mixkit.co/videos/236/236-720.mp4",
  "https://assets.mixkit.co/videos/4985/4985-720.mp4",
];

type Particle = { id: number; x: number; size: number; delay: number; duration: number; opacity: number };

function makeParticles(): Particle[] {
  return Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 6,
    duration: Math.random() * 8 + 10,
    opacity: Math.random() * 0.4 + 0.1,
  }));
}

const WORDS = ["매주 화요일,", "갓 볶은 원두를", "집 앞으로."];
const WORD_COLORS = ["text-white", "text-[#D4A96A]", "text-white"];

function AnimatedCounter({ to }: { to: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const controls = animate(0, to, {
          duration: 2,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (v) => setCount(Math.round(v)),
        });
        return () => controls.stop();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function Hero() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(makeParticles());
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentVideo((prev) => (prev + 1) % COFFEE_VIDEOS.length);
    }, 15000);
    return () => clearTimeout(timer);
  }, [currentVideo]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const bgX = useTransform(springX, [-1, 1], [-18, 18]);
  const bgY = useTransform(springY, [-1, 1], [-10, 10]);
  const deco1X = useTransform(springX, [-1, 1], [-30, 30]);
  const deco1Y = useTransform(springY, [-1, 1], [-20, 20]);
  const deco2X = useTransform(springX, [-1, 1], [20, -20]);
  const deco2Y = useTransform(springY, [-1, 1], [15, -15]);

  function handleMouseMove(e: React.MouseEvent) {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - left) / width) * 2 - 1);
    mouseY.set(((e.clientY - top) / height) * 2 - 1);
  }

  return (
    <section
      className="relative h-screen flex items-end overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      {/* 패럴렉스 비디오 배경 */}
      <motion.div className="absolute inset-[-40px]" style={{ x: bgX, y: bgY }}>
        <AnimatePresence mode="sync">
          <motion.video
            key={currentVideo}
            src={COFFEE_VIDEOS[currentVideo]}
            className="absolute inset-0 w-full h-full object-cover scale-110"
            autoPlay
            muted
            playsInline
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </motion.div>

      {/* 오버레이 */}
      <div className="absolute inset-0 bg-linear-to-t from-[#0D0503] via-[#0D0503]/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-[#0D0503]/80 via-[#0D0503]/20 to-transparent" />

      {/* 파티클 */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#C8853A] pointer-events-none"
          style={{ left: `${p.x}%`, bottom: "-10px", width: p.size, height: p.size, opacity: p.opacity }}
          animate={{
            y: [-10, -900],
            x: [0, (p.id % 2 === 0 ? 1 : -1) * (20 + p.id * 4)],
            opacity: [p.opacity, p.opacity * 0.8, 0],
            scale: [1, 1.4, 0.6],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* 장식 링 */}
      <motion.div
        className="absolute top-[15%] right-[12%] w-64 h-64 rounded-full border border-white/5 pointer-events-none"
        style={{ x: deco1X, y: deco1Y }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-[20%] right-[14%] w-40 h-40 rounded-full border border-[#C8853A]/10 pointer-events-none"
        style={{ x: deco2X, y: deco2Y }}
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-[18%] right-[15.5%] w-4 h-4 rounded-full bg-[#C8853A]/30 pointer-events-none"
        animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 빛 번짐 */}
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top right, rgba(200,133,58,0.12) 0%, transparent 70%)" }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 영상 전환 인디케이터 */}
      <div className="absolute top-6 right-8 flex gap-1.5 z-20">
        {COFFEE_VIDEOS.map((_, i) => (
          <motion.button
            key={i}
            className="h-0.5 rounded-full bg-white/30 overflow-hidden cursor-pointer"
            animate={{ width: i === currentVideo ? 24 : 8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setCurrentVideo(i)}
          >
            {i === currentVideo && (
              <motion.div
                className="h-full bg-[#D4A96A]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 15, ease: "linear" }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* 컨텐츠 */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-20">
        <div className="max-w-2xl">

          {/* 뱃지 */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-white/15 to-transparent -skew-x-12"
              animate={{ x: ["-100%", "250%"] }}
              transition={{ duration: 2.5, delay: 1.5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C8853A] animate-pulse" />
            <span className="text-[#D4A96A] text-xs tracking-widest uppercase font-medium">
              스페셜티 원두 정기 구독
            </span>
          </motion.div>

          {/* 헤드라인 */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.2] mb-5">
            {WORDS.map((word, wi) => (
              <motion.span
                key={wi}
                className={`block ${WORD_COLORS[wi]}`}
                initial={{ opacity: 0, x: -48, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.4 + wi * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* 설명 */}
          <motion.p
            className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-lg"
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            전 세계 최고의 산지에서 엄선한 스페셜티 원두를 로스팅 후 48시간 이내 배송합니다.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.a
              href="#subscribe"
              className="inline-flex items-center justify-center bg-[#C8853A] text-white font-semibold px-7 py-3.5 rounded-full relative overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-[#D4A96A] to-[#C8853A] opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ boxShadow: ["0 0 0px #C8853A00", "0 0 28px #C8853A66", "0 0 0px #C8853A00"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="relative z-10 flex items-center gap-2">
                구독 시작하기
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </span>
            </motion.a>

            <motion.a
              href="#beans"
              className="inline-flex items-center justify-center border border-white/30 text-white font-medium px-7 py-3.5 rounded-full backdrop-blur-sm"
              whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.6)", backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              원두 둘러보기
            </motion.a>
          </motion.div>

          {/* 소셜 프루프 */}
          <motion.div
            className="mt-10 flex items-center gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex -space-x-2">
              {["#C8853A", "#6B3A2A", "#4A2C2A", "#D4A96A"].map((color, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#0D0503] flex items-center justify-center text-xs text-white font-bold"
                  style={{ backgroundColor: color }}
                  initial={{ opacity: 0, scale: 0, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.3 + i * 0.08, type: "spring", stiffness: 300 }}
                >
                  {["김", "이", "박", "최"][i]}
                </motion.div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-3 h-3 text-[#C8853A]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0, rotate: -30 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 1.5 + i * 0.07, type: "spring", stiffness: 400 }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <p className="text-white/50 text-xs">
                <AnimatedCounter to={2400} />명이 매주 화요일을 기다립니다
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <motion.div
        className="absolute bottom-6 right-8 flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="w-px h-10 bg-linear-to-b from-transparent to-white/30"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
        <span className="text-[10px] tracking-widest uppercase rotate-90 origin-center translate-y-4">scroll</span>
      </motion.div>
    </section>
  );
}
