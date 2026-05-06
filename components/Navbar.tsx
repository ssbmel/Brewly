export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
            <span className="text-[#D4A96A] text-xs font-bold">B</span>
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">Brewly</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#story" className="hover:text-white transition-colors">스토리</a>
          <a href="#beans" className="hover:text-white transition-colors">원두</a>
          <a href="#plans" className="hover:text-white transition-colors">구독 플랜</a>
        </div>

        <a
          href="#subscribe"
          className="border border-white/30 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/60 transition-colors backdrop-blur-sm"
        >
          구독 신청하기
        </a>
      </div>
    </nav>
  );
}
