import Link from 'next/link';

export default function AerialPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-purple-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-purple-300 mb-4">07-04 / ドローン活用 › 空撮・測量</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空から切り取る、<br />
            <span className="text-purple-300">最高の一瞬と精密データ</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            4K・8K映像による空撮から、測量・3Dモデリング・インフラ点検まで対応。映像制作・建設・不動産・観光プロモーションなど幅広い業界に貢献します。
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-purple-500 mb-3">空撮サービス</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-8">映像・写真撮影</h2>
              <div className="space-y-5">
                {[
                  { icon: '🎬', title: '映像制作・CM撮影', desc: 'プロモーション映像・企業PR・観光CMなど。映像編集・カラーグレーディングまで対応。' },
                  { icon: '🏘️', title: '不動産・建築撮影', desc: '物件の全景・周辺環境・建設進捗をリアルに記録。購入者・発注者へのプレゼンに活用。' },
                  { icon: '🌅', title: '観光・地域プロモーション', desc: '塩谷町・那須連峰の絶景を4Kで撮影。地域の魅力を最大限に引き出します。' },
                  { icon: '🎵', title: 'イベント・コンサート撮影', desc: 'フェス・式典・スポーツ大会など。ダイナミックな視点でイベントの熱量を記録。' },
                ].map((s, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-3xl flex-shrink-0">{s.icon}</span>
                    <div>
                      <h3 className="font-bold text-navy mb-1">{s.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-purple-500 mb-3">測量・点検サービス</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-8">精密データ取得</h2>
              <div className="space-y-5">
                {[
                  { icon: '📐', title: '土木・建設測量', desc: '点群データ・正射投影図・数値標高モデルを自動生成。従来測量の1/3のコスト・時間で完了。' },
                  { icon: '🏗️', title: 'インフラ点検', desc: '橋梁・ダム・送電線・太陽光パネルなどの定期点検。人が入れない場所もドローンが代行。' },
                  { icon: '🌲', title: '林業・森林調査', desc: '樹冠高・蓄積量・病虫害の有無をドローンで広域調査。森林資源の正確な把握に貢献。' },
                  { icon: '🗺️', title: '3Dモデリング', desc: 'フォトグラメトリで現場の3Dデジタルツインを作成。設計・施工・維持管理に活用。' },
                ].map((s, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-3xl flex-shrink-0">{s.icon}</span>
                    <div>
                      <h3 className="font-bold text-navy mb-1">{s.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: '8K', label: '最大解像度' },
            { num: '4/3', label: 'CMOS センサー' },
            { num: '45min', label: '連続飛行時間' },
            { num: '15km', label: '送信距離' },
          ].map((s, i) => (
            <div key={i} className="p-5 border border-white/10 rounded-xl">
              <div className="text-2xl font-bold text-purple-300 mb-1">{s.num}</div>
              <div className="text-white/50 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone/wildlife" className="text-sm text-sky hover:underline">← 前のサービス：クマ・シカ監視</Link>
          <Link href="/drone/agri-spray" className="text-sm text-sky hover:underline">次のサービス：農薬散布 →</Link>
        </div>
      </section>
    </>
  );
}
