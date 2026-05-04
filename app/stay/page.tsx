import Link from 'next/link';

export default function StayPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-green-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-green-300 mb-4">05・06 / 宿泊・飲食業</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            旧小学校に泊まる、<br />
            <span className="text-green-300">非日常のステイ</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            那須連峰を望む旧船生西小学校をリノベーションした宿泊施設。小林氏が手がける「そらかぜBase 宿泊棟」は2027年開業予定です。
          </p>
        </div>
      </section>

      {/* Concept */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Concept</div>
              <h2 className="text-4xl font-serif font-bold text-navy mb-6">「羽休め」の場所として</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                現代社会で少し疲れた人が、自然の中でリセットできる場所。旧小学校の懐かしい空気と、那須連峰の大自然に囲まれた塩谷町での滞在体験をご提供します。
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                宿泊と飲食はセットでお楽しみいただけます。地元食材を使った食事・ドローン体験・熱気球フライトを組み合わせたプランをご準備予定です。
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-sm">✓</span>
                  <span className="text-gray-700 text-sm">旧教室をリノベーションしたユニークな客室</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-sm">✓</span>
                  <span className="text-gray-700 text-sm">塩谷産食材を使った朝食・夕食プラン</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-sm">✓</span>
                  <span className="text-gray-700 text-sm">ドローン・熱気球体験とのセットプラン</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-sm">✓</span>
                  <span className="text-gray-700 text-sm">那須連峰・塩谷の大自然が目の前に広がる</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-900 to-navy rounded-2xl h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🏡</div>
                <p className="text-white/60 text-sm">2027年開業予定</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Status */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 text-amber-400 px-5 py-2 rounded-full text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            2027年開業に向けて準備中
          </div>
          <h2 className="text-4xl font-serif font-bold text-white mb-6">現在、小林氏と設計を進めています</h2>
          <p className="text-white/60 leading-relaxed mb-10 max-w-2xl mx-auto">
            宿泊・飲食は小林氏が担当する別サイトにて詳細をご案内予定です。メインサイトとは相互リンクで連携し、「そらかぜグループ」として統一したブランドを提供します。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { phase: 'Phase 1', period: '〜2026年', label: '設計・許認可取得' },
              { phase: 'Phase 2', period: '2026〜2027年', label: 'リノベーション工事' },
              { phase: 'Phase 3', period: '2027年', label: '宿泊事業開業' },
            ].map((p, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                <div className="text-sky text-sm font-bold mb-1">{p.phase}</div>
                <div className="text-white/40 text-xs mb-3">{p.period}</div>
                <div className="text-white font-semibold">{p.label}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-accent/80 transition-all">
              開業情報を受け取る →
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-white/8 transition-all">
              トップに戻る
            </Link>
          </div>
        </div>
      </section>

      {/* Cross Link */}
      <section className="bg-off-white py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-center text-2xl font-serif font-bold text-navy mb-8">宿泊と合わせて楽しめる</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: '🎈', title: '熱気球体験', desc: '宿泊前日の早朝フライト。夜明けの空からそらかぜBaseを見下ろす特別体験。', href: '/events' },
              { icon: '🚁', title: 'ドローン教室', desc: '滞在中にドローン操縦を習得。資格取得コースも併設。', href: '/events' },
              { icon: '🏫', title: '施設貸切り', desc: '体育館・グラウンドを丸ごと貸切り。合宿・チームビルディングに。', href: '/rental' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group">
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h4 className="font-serif font-bold text-navy mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                <span className="text-sky text-xs mt-3 block opacity-0 group-hover:opacity-100 transition-opacity">詳しく見る →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
