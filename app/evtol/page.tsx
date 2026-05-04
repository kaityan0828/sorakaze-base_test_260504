import Link from 'next/link';

export default function EvtolPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-indigo-300 mb-4">08 / eVTOL離発着拠点運営</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空飛ぶクルマの時代を、<br />
            <span className="text-indigo-300">塩谷から拓く</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            次世代モビリティ「eVTOL（電動垂直離着陸機）」の離発着拠点（バーティポート）として、旧船生西小学校グラウンドを整備。栃木スカイモビリティネットワークの核心拠点を目指します。
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-indigo-500 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-indigo-400 transition-all">
              事業連携を相談する →
            </Link>
            <a href="#vision" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-white/8 transition-all">
              ビジョンを見る
            </a>
          </div>
        </div>
      </section>

      {/* What is eVTOL */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-indigo-900 to-navy rounded-2xl h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">✈️</div>
                <p className="text-white/60 text-sm">eVTOL / 空飛ぶクルマ</p>
              </div>
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-indigo-500 mb-3">What is eVTOL</div>
              <h2 className="text-4xl font-serif font-bold text-navy mb-6">空飛ぶクルマとは？</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                eVTOL（Electric Vertical Take-Off and Landing）は、電動モーターで垂直に離着陸できる次世代航空機です。ヘリコプターより静かで低コスト、滑走路不要で市街地・山間部でも運用可能。
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                国土交通省は2025年の商用運行開始を目標に規制整備を推進。医療・観光・物流・通勤などに活用が期待されています。
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  { label: '最大速度', val: '〜200km/h' },
                  { label: '航続距離', val: '60〜200km' },
                  { label: '乗車定員', val: '2〜6名' },
                  { label: '騒音', val: 'ヘリの1/10以下' },
                ].map((s, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4">
                    <p className="text-gray-400 text-xs mb-1">{s.label}</p>
                    <p className="font-bold text-navy">{s.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="bg-navy py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-indigo-300 mb-3">Our Vision</div>
            <h2 className="text-4xl font-serif font-bold text-white">そらかぜBaseが目指すバーティポート</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🏥', title: '医療アクセスの改善', desc: '那須連峰の山間部から宇都宮市内の病院まで、従来2時間の移動を20分に短縮。救急搬送・専門医アクセスを革新。' },
              { icon: '🏘️', title: '地域間交通の再編', desc: '塩谷〜日光〜那須〜宇都宮を空路で結ぶ地域観光ネットワーク。観光客誘致と住民の移動利便性を同時に向上。' },
              { icon: '🌾', title: '農産品の当日出荷', desc: '採れたての農産品を東京・仙台まで当日輸送。高鮮度・高付加価値農業で塩谷の農業経営を変える。' },
            ].map((v, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-indigo-400/30 hover:bg-indigo-400/5 transition-all">
                <div className="text-5xl mb-5">{v.icon}</div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-off-white py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-indigo-500 mb-3">Roadmap</div>
            <h2 className="text-4xl font-serif font-bold text-navy">拠点整備ロードマップ</h2>
          </div>
          <div className="space-y-4">
            {[
              { phase: 'Phase 1', period: '2025〜2026年', title: 'ドローン拠点・飛行実証', desc: 'グラウンドでのドローン飛行実証・物流実験。国交省・自治体との協議開始。バーティポート設置の許認可調査。', status: '実施中', color: 'bg-indigo-500' },
              { phase: 'Phase 2', period: '2026〜2027年', title: 'バーティポート設計・整備', desc: '充電設備・駐機スペース・管制施設の設計・建設。eVTOLメーカーとの実証飛行パートナーシップ締結。', status: '準備中', color: 'bg-indigo-300' },
              { phase: 'Phase 3', period: '2027〜2028年', title: '商用運行・地域展開', desc: 'eVTOL商用運行に合わせた離発着サービス開始。医療・観光・物流の各ユースケースでの実運用。', status: '計画中', color: 'bg-gray-300' },
              { phase: 'Phase 4', period: '2028年〜', title: '栃木スカイモビリティ拠点網', desc: '塩谷を起点に栃木県内の複数拠点を接続。医療・観光・農業を統合したスカイモビリティエコシステムの完成。', status: '長期計画', color: 'bg-gray-200' },
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 flex gap-6 items-start">
                <div className={`${r.color} text-white text-xs font-bold px-3 py-1 rounded-full flex-shrink-0 mt-1`}>{r.status}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="text-indigo-500 font-bold text-sm">{r.phase}</span>
                    <span className="text-gray-400 text-xs">{r.period}</span>
                  </div>
                  <h3 className="font-serif font-bold text-navy text-lg mb-2">{r.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B CTA */}
      <section className="bg-indigo-900 py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-xs font-bold tracking-widest uppercase text-indigo-300 mb-4">For Partners</div>
          <h2 className="text-4xl font-serif font-bold text-white mb-6">事業者・自治体の皆様へ</h2>
          <p className="text-white/60 leading-relaxed mb-10 max-w-2xl mx-auto">
            eVTOL拠点整備・実証実験への参画・共同研究など、幅広い形でのパートナーシップをご検討の方はお気軽にご連絡ください。自治体・医療機関・物流・観光事業者からのご相談を歓迎します。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-indigo-400 text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-indigo-300 transition-all">
              事業連携・お問い合わせ →
            </Link>
            <Link href="/consulting" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-white/8 transition-all">
              PMコンサルティングも見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
