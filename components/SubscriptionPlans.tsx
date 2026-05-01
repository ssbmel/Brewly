const plans = [
  {
    name: "라이트",
    tagline: "커피 입문자를 위한",
    price: "19,900",
    period: "월",
    amount: "200g",
    frequency: "주 1회",
    highlight: false,
    features: [
      "200g 원두 / 주 1회",
      "큐레이터 추천 원두",
      "로스팅 노트 동봉",
      "무료 배송",
      "언제든 구독 변경",
    ],
    cta: "라이트 시작하기",
  },
  {
    name: "클래식",
    tagline: "가장 인기 있는 플랜",
    price: "34,900",
    period: "월",
    amount: "400g",
    frequency: "주 1회",
    highlight: true,
    features: [
      "400g 원두 / 주 1회",
      "원두 2종 블렌딩 선택",
      "로스팅 노트 + 브루잉 가이드",
      "무료 배송",
      "언제든 구독 변경",
      "월 1회 신규 원두 체험",
    ],
    cta: "클래식 시작하기",
  },
  {
    name: "프리미엄",
    tagline: "진지한 커피 러버를 위한",
    price: "52,900",
    period: "월",
    amount: "600g",
    frequency: "주 1회",
    highlight: false,
    features: [
      "600g 원두 / 주 1회",
      "원두 전량 직접 선택",
      "로스팅 노트 + 테이스팅 키트",
      "무료 배송",
      "언제든 구독 변경",
      "월 2회 리저브 원두 제공",
      "큐레이터 1:1 상담",
    ],
    cta: "프리미엄 시작하기",
  },
];

export default function SubscriptionPlans() {
  return (
    <section id="plans" className="bg-[#F5EFE6] py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block text-[#C8853A] text-xs font-semibold tracking-widest uppercase mb-4 border-b border-[#C8853A]/30 pb-1">
            구독 플랜
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#2C1810] leading-tight">
            나에게 맞는 플랜을
            <span className="block text-[#C8853A]">선택하세요</span>
          </h2>
          <p className="text-[#8A6050] mt-4 max-w-lg mx-auto">
            언제든지 플랜 변경 및 구독 취소가 가능합니다. 첫 달은 10% 할인 혜택을 드립니다.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl overflow-hidden transition-all duration-300 ${
                plan.highlight
                  ? "bg-[#2C1810] shadow-2xl shadow-[#2C1810]/30 md:-mt-4 md:mb-4 ring-2 ring-[#C8853A]"
                  : "bg-white border border-[#E8DFD0] hover:shadow-lg"
              }`}
            >
              {/* Plan header */}
              <div className={`p-8 pb-6 ${plan.highlight ? "border-b border-[#4A2C2A]" : "border-b border-[#E8DFD0]"}`}>
                {plan.highlight && (
                  <div className="inline-block bg-[#C8853A] text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
                    추천
                  </div>
                )}
                <p className={`text-sm mb-1 ${plan.highlight ? "text-[#8A6050]" : "text-[#8A6050]"}`}>
                  {plan.tagline}
                </p>
                <h3 className={`font-display text-2xl font-bold mb-4 ${plan.highlight ? "text-[#F5EFE6]" : "text-[#2C1810]"}`}>
                  {plan.name}
                </h3>

                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-sm ${plan.highlight ? "text-[#8A6050]" : "text-[#8A6050]"}`}>₩</span>
                  <span className={`font-display text-4xl font-bold leading-none ${plan.highlight ? "text-[#F5EFE6]" : "text-[#2C1810]"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm pb-1 ${plan.highlight ? "text-[#8A6050]" : "text-[#8A6050]"}`}>/{plan.period}</span>
                </div>

                <div className={`inline-flex items-center gap-2 text-xs rounded-full px-3 py-1 ${plan.highlight ? "bg-[#4A2C2A] text-[#D4A96A]" : "bg-[#F5EFE6] text-[#6B3A2A]"}`}>
                  <span>{plan.amount}</span>
                  <span className="opacity-40">·</span>
                  <span>{plan.frequency}</span>
                </div>
              </div>

              {/* Features */}
              <div className="p-8">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-[#C8853A]" : "text-[#C8853A]"}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${plan.highlight ? "text-[#B8967A]" : "text-[#6B3A2A]"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#subscribe"
                  className={`block text-center py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.02] ${
                    plan.highlight
                      ? "bg-[#C8853A] text-white hover:bg-[#D4A96A] shadow-lg shadow-[#C8853A]/30"
                      : "border-2 border-[#2C1810] text-[#2C1810] hover:bg-[#2C1810] hover:text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#B8967A] text-sm mt-10">
          모든 플랜은 첫 배송 무료 체험 후 정기 구독이 시작됩니다. 부담 없이 시작해보세요.
        </p>
      </div>
    </section>
  );
}
