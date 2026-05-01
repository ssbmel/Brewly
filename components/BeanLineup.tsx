import Image from "next/image";
import FadeIn from "./FadeIn";

const beans = [
  {
    name: "에티오피아 예르가체페",
    origin: "Ethiopia · Yirgacheffe",
    roast: "라이트",
    roastLevel: 1,
    flavor: ["꽃향기", "복숭아", "자스민"],
    description: "아프리카 고산지대의 밝고 섬세한 스페셜티. 꽃향기와 베리류의 산미가 조화롭습니다.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=85",
    price: "월 ₩19,900~",
  },
  {
    name: "콜롬비아 후일라",
    origin: "Colombia · Huila",
    roast: "미디엄",
    roastLevel: 2,
    flavor: ["캐러멜", "사과", "견과류"],
    description: "달콤한 캐러멜과 사과의 산미가 균형을 이루는 클래식한 스페셜티 원두입니다.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=85",
    price: "월 ₩19,900~",
  },
  {
    name: "과테말라 안티구아",
    origin: "Guatemala · Antigua",
    roast: "미디엄 다크",
    roastLevel: 3,
    flavor: ["다크초콜릿", "브라운슈거", "스파이스"],
    description: "화산 토양에서 자란 풍부한 바디감의 원두. 진한 초콜릿과 스파이시한 여운이 매력적입니다.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=85",
    price: "월 ₩19,900~",
  },
  {
    name: "케냐 AA",
    origin: "Kenya · Central",
    roast: "라이트 미디엄",
    roastLevel: 2,
    flavor: ["블랙커런트", "토마토", "와인"],
    description: "케냐 최고 등급의 AA 원두. 와인과 같은 복잡한 산미와 진한 과일향이 특징입니다.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=85",
    price: "월 ₩19,900~",
  },
];

const roastDots = (level: number) =>
  [1, 2, 3, 4].map((i) => (
    <div
      key={i}
      className={`w-2 h-2 rounded-full transition-colors ${
        i <= level ? "bg-[#C8853A]" : "bg-[#E8DFD0]"
      }`}
    />
  ));

export default function BeanLineup() {
  return (
    <section id="beans" className="bg-[#FDFAF5] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <div className="inline-block text-[#C8853A] text-xs font-semibold tracking-widest uppercase mb-4 border-b border-[#C8853A]/30 pb-1">
              원두 라인업
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#2C1810] leading-tight">
              세계 최고의 산지에서
              <span className="block text-[#C8853A]">직접 엄선한 원두</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#8A6050] mt-4 max-w-xl mx-auto leading-relaxed">
              스페셜티 커피 협회(SCA) 기준 85점 이상의 원두만을 취급합니다.
              매달 새로운 원두가 큐레이션됩니다.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {beans.map((bean, i) => (
            <FadeIn key={bean.name} delay={i * 0.1} className="h-full">
              <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8DFD0] hover:shadow-xl hover:shadow-[#C8853A]/10 hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="h-44 relative overflow-hidden">
                  <Image
                    src={bean.image}
                    alt={bean.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    {bean.roast}
                  </div>
                  <div className="absolute bottom-3 right-4 text-white/70 text-xs">
                    {bean.origin}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display font-bold text-[#2C1810] text-lg leading-tight mb-1">
                    {bean.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-[#8A6050] text-xs mr-1">로스팅</span>
                    {roastDots(bean.roastLevel)}
                  </div>
                  <p className="text-[#8A6050] text-sm leading-relaxed mb-4">{bean.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {bean.flavor.map((f) => (
                      <span key={f} className="text-xs bg-[#F5EFE6] text-[#6B3A2A] px-2.5 py-1 rounded-full border border-[#E8DFD0]">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-[#B8967A] text-sm mt-10">
            * 시즌에 따라 구성 원두가 달라질 수 있습니다. 매달 새로운 스페셜티 원두를 만나보세요.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
