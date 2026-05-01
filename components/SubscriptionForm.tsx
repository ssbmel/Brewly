"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const plans = ["라이트 (₩19,900/월)", "클래식 (₩34,900/월)", "프리미엄 (₩52,900/월)"];
const roasts = ["라이트 (산미 선호)", "미디엄 (균형감)", "다크 (바디감 선호)", "상관없음 (큐레이터 추천)"];

const guarantees = [
  { icon: "🔄", text: "언제든 취소 가능, 위약금 없음" },
  { icon: "📦", text: "첫 배송 무료 체험" },
  { icon: "☕", text: "SCA 85점 이상 스페셜티 원두 보장" },
  { icon: "🚚", text: "전국 무료 배송" },
];

export default function SubscriptionForm() {
  const [form, setForm] = useState({ name: "", email: "", plan: "", roast: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "이름을 입력해주세요";
    if (!form.email.trim()) e.email = "이메일을 입력해주세요";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "올바른 이메일 형식이 아닙니다";
    if (!form.plan) e.plan = "플랜을 선택해주세요";
    if (!form.roast) e.roast = "선호 로스팅을 선택해주세요";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `w-full bg-[#2C1810] border rounded-xl px-4 py-3.5 text-[#F5EFE6] placeholder-[#6B3A2A] focus:outline-none focus:ring-2 focus:ring-[#C8853A] transition-colors text-sm ${
      errors[field] ? "border-red-500/60" : "border-[#4A2C2A] focus:border-[#C8853A]"
    }`;

  return (
    <section id="subscribe" className="bg-[#1A0A06] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <FadeIn direction="right">
              <div className="inline-block text-[#C8853A] text-xs font-semibold tracking-widest uppercase mb-4 border-b border-[#C8853A]/30 pb-1">
                구독 신청
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5EFE6] leading-tight mb-6">
                매주 화요일이
                <span className="block text-[#C8853A]">기다려지도록.</span>
              </h2>
            </FadeIn>
            <FadeIn direction="right" delay={0.2}>
              <p className="text-[#8A6050] leading-relaxed mb-8">
                지금 신청하시면 첫 배송을 무료로 체험하실 수 있습니다.
                마음에 들지 않으면 언제든 취소 가능합니다.
              </p>
            </FadeIn>
            <div className="space-y-4">
              {guarantees.map((item, i) => (
                <FadeIn key={item.text} direction="right" delay={0.3 + i * 0.08}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-[#B8967A] text-sm">{item.text}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <FadeIn delay={0.2}>
            <div className="bg-[#2C1810]/40 border border-[#4A2C2A] rounded-3xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-[#C8853A]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-[#C8853A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F5EFE6] mb-2">신청 완료!</h3>
                  <p className="text-[#8A6050] text-sm leading-relaxed">
                    <span className="text-[#D4A96A]">{form.email}</span>로 확인 메일을 보내드렸습니다.
                    <br />다음 화요일 배송을 기대해주세요 ☕
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", plan: "", roast: "" }); }}
                    className="mt-6 text-[#C8853A] text-sm underline underline-offset-2 hover:text-[#D4A96A]"
                  >
                    다시 신청하기
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-[#F5EFE6] mb-6">무료 체험 신청</h3>

                  <div>
                    <label className="block text-[#B8967A] text-xs font-medium mb-2 tracking-wide">이름</label>
                    <input
                      type="text"
                      placeholder="홍길동"
                      value={form.name}
                      onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                      className={inputClass("name")}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-[#B8967A] text-xs font-medium mb-2 tracking-wide">이메일</label>
                    <input
                      type="email"
                      placeholder="coffee@example.com"
                      value={form.email}
                      onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                      className={inputClass("email")}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-[#B8967A] text-xs font-medium mb-2 tracking-wide">구독 플랜</label>
                    <div className="space-y-2">
                      {plans.map((plan) => (
                        <label
                          key={plan}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                            form.plan === plan ? "border-[#C8853A] bg-[#C8853A]/10" : "border-[#4A2C2A] hover:border-[#6B3A2A]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="plan"
                            value={plan}
                            checked={form.plan === plan}
                            onChange={(e) => { setForm({ ...form, plan: e.target.value }); setErrors({ ...errors, plan: "" }); }}
                            className="accent-[#C8853A]"
                          />
                          <span className="text-[#D4A96A] text-sm">{plan}</span>
                        </label>
                      ))}
                    </div>
                    {errors.plan && <p className="text-red-400 text-xs mt-1">{errors.plan}</p>}
                  </div>

                  <div>
                    <label className="block text-[#B8967A] text-xs font-medium mb-2 tracking-wide">로스팅 선호도</label>
                    <div className="grid grid-cols-2 gap-2">
                      {roasts.map((roast) => (
                        <label
                          key={roast}
                          className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-colors text-xs ${
                            form.roast === roast
                              ? "border-[#C8853A] bg-[#C8853A]/10 text-[#D4A96A]"
                              : "border-[#4A2C2A] text-[#8A6050] hover:border-[#6B3A2A]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="roast"
                            value={roast}
                            checked={form.roast === roast}
                            onChange={(e) => { setForm({ ...form, roast: e.target.value }); setErrors({ ...errors, roast: "" }); }}
                            className="accent-[#C8853A]"
                          />
                          {roast}
                        </label>
                      ))}
                    </div>
                    {errors.roast && <p className="text-red-400 text-xs mt-1">{errors.roast}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C8853A] hover:bg-[#D4A96A] text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#C8853A]/30 mt-2"
                  >
                    첫 배송 무료로 시작하기
                  </button>

                  <p className="text-[#6B3A2A] text-xs text-center">
                    신청 즉시 확인 메일이 발송됩니다. 개인정보는 안전하게 보호됩니다.
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
