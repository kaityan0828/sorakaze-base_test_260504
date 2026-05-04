export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/60 py-12 px-8 mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start gap-12 flex-wrap mb-10">
          <div>
            <div className="text-white text-lg font-serif mb-2">そらかぜBase</div>
            <div className="text-sm leading-relaxed space-y-1">
              <p>〒329-2441</p>
              <p>栃木県塩谷郡塩谷町船生5991-1</p>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-0.5 text-sm">
            <a href="/" className="text-white/50 hover:text-sky transition-colors py-0.5">トップページ</a>
            <a href="/about" className="text-white/50 hover:text-sky transition-colors py-0.5">そらかぜBaseとは</a>
            <a href="/business" className="text-white/50 hover:text-sky transition-colors py-0.5">事業紹介</a>
            <a href="/community" className="text-white/50 hover:text-sky transition-colors py-0.5">塩谷町の皆様へ</a>
            <a href="/company" className="text-white/50 hover:text-sky transition-colors py-0.5">運営会社</a>
            <a href="/access" className="text-white/50 hover:text-sky transition-colors py-0.5">アクセス</a>
            <a href="/contact" className="text-white/50 hover:text-sky transition-colors py-0.5">お問い合わせ</a>
          </nav>
        </div>

        <div className="border-t border-white/8 pt-6 flex justify-between items-center flex-wrap gap-4">
          <div className="text-xs font-display">
            © {currentYear} そらかぜBase. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
