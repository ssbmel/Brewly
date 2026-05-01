const stats = [
  { value: '2,400+', label: '구독 회원' },
  { value: '18개국', label: '원두 산지' },
  { value: '48h', label: '로스팅 후 배송' },
  { value: '4.9', label: '평균 평점' },
];

export default function BrandStory() {
  return (
    <section id="story" className="bg-[#F5EFE6] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <div className="relative">
            {/* Main card */}
            <div className="relative bg-[#2C1810] rounded-3xl overflow-hidden aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4A2C2A] to-[#0D0503]" />

              {/* Coffee ring art */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 rounded-full border-8 border-[#C8853A]/20" />
                  <div className="absolute inset-4 rounded-full border-4 border-[#C8853A]/30" />
                  <div className="absolute inset-10 rounded-full border-2 border-[#C8853A]/40" />
                  <div className="absolute inset-16 rounded-full bg-gradient-to-br from-[#C8853A]/60 to-[#3D2314]" />
                  <div className="absolute inset-20 rounded-full bg-[#1A0A06]" />
                  <div className="absolute inset-[88px] rounded-full bg-gradient-to-br from-[#4A2C2A] to-[#2C1810]" />
                </div>
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0D0503] to-transparent">
                <p className="font-display text-[#D4A96A] text-lg italic">
                  Every cup tells a story
                </p>
                <p className="text-[#8A6050] text-sm mt-1">
                  — Brewly, 2021년 창립
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-4 top-8 bg-[#C8853A] text-white rounded-2xl px-5 py-4 shadow-xl shadow-[#C8853A]/30">
              <p className="text-2xl font-bold">48h</p>
              <p className="text-xs opacity-90">로스팅 후 배송</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <div className="inline-block text-[#C8853A] text-xs font-semibold tracking-widest uppercase mb-4 border-b border-[#C8853A]/30 pb-1">
              우리의 이야기
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#2C1810] leading-tight mb-6">
              커피 한 잔에
              <span className="block text-[#C8853A]">담긴 여정</span>
            </h2>

            <div className="space-y-4 text-[#6B3A2A] leading-relaxed">
              <p>
                Brewly는 커피를 단순한 음료가 아닌, 하나의 경험으로 바라봅니다.
                2021년, 세 명의 바리스타가 최고의 원두를 가장 신선하게 라는 단
                하나의 목표로 시작했습니다.
              </p>
              <p>
                에티오피아의 고산지대부터 콜롬비아의 커피 벨트까지, 우리
                큐레이터가 직접 발로 뛰어 엄선한 스페셜티 원두만을 다룹니다.
                단순한 유통이 아닌, 농장과 당신의 컵 사이의 진짜 이야기를
                전합니다.
              </p>
              <p>
                매주 화요일, 로스팅 후 48시간 이내 배송되는 원두는 그 어떤
                카페에서도 맛볼 수 없는 신선함을 선사합니다.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-5 border border-[#E8DFD0]"
                >
                  <p className="font-display text-3xl font-bold text-[#2C1810]">
                    {stat.value}
                  </p>
                  <p className="text-[#8A6050] text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
