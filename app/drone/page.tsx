import Link from 'next/link';

const services = [
  { id: 'disaster', icon: '🚨', title: '災害支援', sub: 'Disaster Response', color: 'from-red-900 to-red-700', tagColor: 'bg-red-100 text-red-600', desc: '被災地の上空からリアルタイム映像を提供し、救助活動・状況把握・物資輸送を支援。24時間対応体制で地域の安全を守ります。' },
  { id: 'logistics', icon: '📦', title: '物流・配送', sub: 'Drone Logistics', color: 'from-blue-900 to-blue-700', tagColor: 'bg-blue-100 text-blue-600', desc: '山間部・離島など陸路が困難な地域へのラストマイル配送を実現。薬品・食料・緊急物資の空中輸送で地域ライフラインを支えます。' },
  { id: 'wildlife', icon: '🐻', title: 'クマ・シカ監視', sub: 'Wildlife Monitoring', color: 'from-amber-900 to-amber-700', tagColor: 'bg-amber-100 text-amber-600', desc: 'サーマルカメラ・AIを搭載したドローンで有害獣（クマ・シカ）の生息域・行動を広域監視。農業被害・人身事故のリスクを早期に検知します。' },
  { id: 'aerial', icon: '🎥', title: '空撮・測量', sub: 'Aerial Photography', color: 'from-purple-900 to-purple-700', tagColor: 'bg-purple-100 text-purple-600', desc: '4K・8K映像による空撮から、測量・3Dモデリング・インフラ点検まで対応。映像制作・建設・不動産など幅広い業界のニーズに応えます。' },
  { id: 'agri-spray', icon: '🌿', title: '農薬散布', sub: 'Agricultural Spraying', color: 'from-green-900 to-green-700', tagColor: 'bg-green-100 text-green-600', desc: '大型農業ドローンによる精密農薬散布で、作業時間・農薬使用量を大幅削減。急傾斜地や大規模水田にも対応し、農家の負担を軽減します。' },
  { id: 'smart-agri', icon: '🌾', title: 'スマート農業', sub: 'Smart Agriculture', color: 'from-teal-900 to-teal-700', tagColor: 'bg-teal-100 text-teal-600', desc: 'マルチスペクトルカメラ・センサーで圃場の生育状況・土壌状態をリアルタイム分析。データ駆動型農業で収穫量アップ・コスト削減を実現します。' },
];

export default function DronePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">07 / ドローン活用ビジネス</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            ドローンで解決する、<br />
            <span className="text-sky">地域の6つの課題</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            災害支援から農業まで、ドローン技術を社会に実装する6つのビジネスを展開。栃木県・塩谷から全国へ、スカイモビリティの力で地域の未来を切り拓きます。
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">6 Services</div>
            <h2 className="text-4xl font-serif font-bold text-navy">6つの活用分野</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link key={s.id} href={`/drone/${s.id}`}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className={`h-48 bg-gradient-to-br ${s.color} flex items-center justify-center text-7xl relative overflow-hidden`}>
                  <span className="group-hover:scale-110 transition-transform duration-500">{s.icon}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                    詳しく見る →
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${s.tagColor}`}>{s.sub}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Drone */}
      <section className="bg-navy py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Why Drone</div>
            <h2 className="text-4xl font-serif font-bold text-white">なぜドローンが地域を変えるのか</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '⚡', title: '圧倒的スピード', desc: '陸上輸送の10倍以上の速さで到達。緊急時・災害時に真価を発揮します。' },
              { icon: '🗺️', title: '場所を選ばない', desc: '山岳地帯・離島・急傾斜地など従来の輸送・作業が困難な場所も問題なし。' },
              { icon: '💰', title: 'コスト削減', desc: 'ヘリコプターの1/10以下のコストで空からのサービスを実現します。' },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 border border-white/10 rounded-2xl hover:border-sky/30 hover:bg-white/3 transition-all">
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* License */}
      <section className="bg-off-white py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-20 h-20 rounded-2xl bg-sky/10 flex items-center justify-center text-5xl flex-shrink-0">🪪</div>
            <div className="flex-1">
              <h3 className="text-2xl font-serif font-bold text-navy mb-3">国家資格保有・安全運航体制</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                当社パイロットは全員が国土交通省認定の「ドローン国家資格（一等・二等）」を取得済み。機体点検・保険加入・飛行計画の事前申請など、安全最優先の運航体制を徹底しています。
              </p>
              <div className="flex gap-3 flex-wrap text-xs">
                <span className="bg-sky/10 text-sky px-3 py-1 rounded-full font-semibold">国家資格（一等）保有</span>
                <span className="bg-sky/10 text-sky px-3 py-1 rounded-full font-semibold">損害賠償保険加入</span>
                <span className="bg-sky/10 text-sky px-3 py-1 rounded-full font-semibold">飛行申請対応</span>
                <span className="bg-sky/10 text-sky px-3 py-1 rounded-full font-semibold">DJI認定企業</span>
              </div>
            </div>
            <Link href="/contact" className="flex-shrink-0 inline-flex items-center gap-2 bg-sky text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-sky/80 transition-all">
              お問い合わせ →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 px-8 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">導入・実証実験のご相談</h2>
          <p className="text-white/60 text-sm mb-8">自治体・農業法人・建設業・物流企業など、幅広い業種からのお問い合わせをお待ちしています。</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-sky text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-sky/80 transition-all">
            ドローン活用を相談する →
          </Link>
        </div>
      </section>
    </>
  );
}
