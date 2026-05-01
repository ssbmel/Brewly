export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFAF5]/90 backdrop-blur-md border-b border-[#E8DFD0]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#2C1810] rounded-full flex items-center justify-center">
            <span className="text-[#D4A96A] text-xs font-bold">B</span>
          </div>
          <span className="font-display font-bold text-xl text-[#2C1810] tracking-tight">Brewly</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#6B3A2A]">
          <a href="#story" className="hover:text-[#2C1810] transition-colors">스토리</a>
          <a href="#beans" className="hover:text-[#2C1810] transition-colors">원두</a>
          <a href="#plans" className="hover:text-[#2C1810] transition-colors">구독 플랜</a>
        </div>

        <a
          href="#subscribe"
          className="bg-[#2C1810] text-[#F5EFE6] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#4A2C2A] transition-colors"
        >
          구독 신청하기
        </a>
      </div>
    </nav>
  );
}
