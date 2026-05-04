import Link from 'next/link';

export default function DisasterPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-red-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-red-300 mb-4">07-01 / ドローン活用 › 災害支援</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空から守る、<br />
            <span className="text-red-300">地域の命と安全</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            土砂崩れ・水害・山岳遭難など、陸路が寸断された被災地にドローンが飛ぶ。リアルタイム映像・物資投下・生存者探索で、初動対応を支援します。
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-red-500 mb-3">Service Menu</div>
            <h2 className="text-4xl font-serif font-bold text-navy">対応できる災害支援</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎥', title: '被災地空撮・状況把握', desc: '4K映像・サーマルカメラでリアルタイム被害状況を把握。指揮本部への映像伝送で迅速な意思決定を支援。', detail: 'ホバリング・定点観測・広域スキャン' },
              { icon: '📦', title: '緊急物資輸送', desc: '食料・水・医薬品・通信機器を被孤立地域へ空中輸送。最大積載量10kgのドローンで複数往復運用。', detail: '最大積載10kg / 半径5km対応' },
              { icon: '🔍', title: '生存者・行方不明者探索', desc: 'サーマルカメラで体温検知。夜間・悪天候下でも生存者を探索。GPSデータで正確な位置を特定・共有。', detail: '夜間対応 / サーマルカメラ搭載' },
              { icon: '📡', title: '通信中継・Wi-Fi中継', desc: '被災地の通信が途絶した場合、ドローンを中継機として上空に配備。救助者・被救助者間の通信を確保。', detail: '上空100m / 半径3km中継可能' },
              { icon: '🗺️', title: '3D被害地図作成', desc: '点群データ取得で被災地の3Dマップを迅速に作成。土砂流出量・建物被害・道路崩壊を可視化。', detail: '正射投影図・3Dモデル・数値標高' },
              { icon: '🚁', title: '24時間即応体制', desc: '災害協定締結自治体への優先対応。コール後2時間以内の出動を目標とした即応チームを編成。', detail: '協定自治体 優先対応' },
            ].map((s, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-red-100 transition-all">
                <span className="text-4xl block mb-4">{s.icon}</span>
                <h3 className="text-lg font-serif font-bold text-navy mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-xs bg-red-50 text-red-400 px-3 py-1 rounded-full">{s.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case */}
      <section className="bg-off-white py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Case Study</div>
            <h2 className="text-3xl font-serif font-bold text-navy">実証・実績</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { year: '2025年', title: '国土交通省補助 ドローン物資輸送実証', desc: '塩谷町内の山間部を対象に、孤立集落への物資輸送実証を実施。3km先の集落へ10分以内の到着を確認。', tag: '実証実験' },
              { year: '2024年', title: '那須火山活動時 空撮・状況把握支援', desc: '那須岳周辺の火山活動時に、登山道の安全確認と入山規制区域の状況把握を自治体と連携して実施。', tag: '実績' },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-red-100 text-red-600 px-2.5 py-1 rounded-full font-semibold">{c.tag}</span>
                  <span className="text-xs text-gray-400">{c.year}</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-navy mb-3">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-navy py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/50 text-sm mb-6">災害協定・連携機関</p>
          <div className="flex flex-wrap justify-center gap-4 text-white/40 text-sm">
            {['塩谷町', '栃木県', '国土交通省（補助採択）', '消防署・防災部局', '農業協同組合'].map(p => (
              <span key={p} className="border border-white/15 px-4 py-2 rounded-full hover:border-sky/40 hover:text-sky/60 transition-all">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Nav */}
      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone" className="text-sm text-sky hover:underline">← ドローン活用一覧に戻る</Link>
          <Link href="/drone/logistics" className="text-sm text-sky hover:underline">次のサービス：物流・配送 →</Link>
        </div>
      </section>
    </>
  );
}
