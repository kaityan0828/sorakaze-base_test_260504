import Link from 'next/link';

export default function CommunityPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Community</div>
          <h1 className="text-5xl font-serif font-bold text-white">塩谷町の皆様へ</h1>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-off-white rounded-lg p-12">
            <div className="space-y-6 text-base text-gray-500 leading-relaxed">
              <p>
                我々「そらかぜBase」は、地元で愛されてきた旧船生西小学校の伝統を継承し、地域に根差した様々な事業を展開したく考えております。
              </p>
              <p>
                そのためには、個人・法人かかわらず、町内の皆様のご協力が不可欠であると考えております。もし、協業や連携など、「そらかぜBaseと何かできそう」というアイデアをお持ちの方がいらっしゃいましたら、お気軽にご連絡いただけますと大変幸いです。
              </p>
              <p>
                また、我々からご提案やご依頼をさせていただく場面も多々あるかと存じます。その際は前向きにご検討いただけますと幸いでございます。
              </p>
              <p>
                今後とも、どうぞよろしくお願いいたします。
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-sky text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-sky-light hover:shadow-lg transition-all duration-350 border-2 border-sky"
            >
              お問い合わせはこちら →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
