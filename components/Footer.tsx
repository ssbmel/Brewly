import FadeIn from "./FadeIn";

const links = {
  서비스: ["구독 플랜", "원두 라인업", "브랜드 스토리", "이용 방법"],
  고객지원: ["자주 묻는 질문", "구독 관리", "배송 조회", "1:1 문의"],
  회사: ["회사 소개", "큐레이터 소개", "채용", "파트너십"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0D0503] text-[#6B3A2A] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <FadeIn direction="right" className="md:col-span-1">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#2C1810] rounded-full flex items-center justify-center border border-[#4A2C2A]">
                  <span className="text-[#D4A96A] text-xs font-bold">B</span>
                </div>
                <span className="font-display font-bold text-xl text-[#F5EFE6]">Brewly</span>
              </div>
              <p className="text-sm leading-relaxed mb-6 text-[#4A2C2A]">
                매주 화요일, 갓 볶은 스페셜티 원두를 집 앞으로.
              </p>
              <div className="flex gap-3">
                {["인스타그램", "유튜브", "블로그"].map((social) => (
                  <div
                    key={social}
                    className="w-9 h-9 bg-[#2C1810] border border-[#3D2314] rounded-full flex items-center justify-center hover:border-[#4A2C2A] transition-colors cursor-pointer"
                  >
                    <span className="text-[#4A2C2A] text-xs">{social[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {Object.entries(links).map(([category, items], i) => (
            <FadeIn key={category} delay={0.1 + i * 0.08}>
              <div>
                <h4 className="text-[#8A6050] text-xs font-semibold tracking-widest uppercase mb-4">{category}</h4>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-[#4A2C2A] hover:text-[#8A6050] text-sm transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="border-t border-[#1A0A06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#2C1810]">© 2024 Brewly Inc. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-[#2C1810]">
              <a href="#" className="hover:text-[#4A2C2A] transition-colors">이용약관</a>
              <a href="#" className="hover:text-[#4A2C2A] transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-[#4A2C2A] transition-colors">사업자 정보</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
