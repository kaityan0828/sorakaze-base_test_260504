import Link from 'next/link';

export default function LogisticsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-blue-300 mb-4">07-02 / ドローン活用 › 物流・配送</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空が結ぶ、<br />
            <span className="text-blue-300">ラストマイルの革命</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            山間部・高齢化集落・過疎地域へのドローン配送で、物流の「空白地帯」を解消。医薬品・食料・日用品を翌日ではなく「今日」届けます。
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-3">Problem</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-6">解決する課題</h2>
              <div className="space-y-5">
                {[
                  { icon: '🏔️', title: '山間部・離島への配送困難', desc: '道路が整備されていない集落や離島への物流コストは都市部の5〜10倍。高齢者が多い地域ほど移動自体が困難。' },
                  { icon: '👴', title: '買い物難民問題', desc: '車を持たない高齢者は食料・日用品の調達自体が困難。コンビニ・スーパーまで片道30分以上の集落も多い。' },
                  { icon: '💊', title: '緊急医薬品の遅延', desc: '急病時の投薬・AEDなど、「あと10分早ければ」という局面にドローンが介入。' },
                ].map((p, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-3xl flex-shrink-0">{p.icon}</span>
                    <div>
                      <h3 className="font-bold text-navy mb-1">{p.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-3">Solution</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-6">ドローン物流の仕組み</h2>
              <div className="space-y-4">
                {[
                  { step: '01', title: '注文受付', desc: 'スマホアプリ・電話で注文。GPS座標または住所で配送先を指定。' },
                  { step: '02', title: '積載・離陸', desc: 'そらかぜBase（拠点）から自動積載。国家資格を持つパイロットが監視の元、離陸。' },
                  { step: '03', title: '自動飛行', desc: '事前設定されたルートを自動巡航。障害物検知センサーで安全を確保。' },
                  { step: '04', title: '着地・受取り', desc: '指定エリアに安全に着地またはホバリング降下。荷物を取り外して完了。' },
                ].map((s, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">{s.step}</div>
                    <div className="flex-1 pb-4 border-b border-gray-50 last:border-0">
                      <h3 className="font-bold text-navy mb-1">{s.title}</h3>
                      <p className="text-gray-500 text-sm">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-white text-center mb-12">運用スペック</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: '15km', label: '最大航続距離' },
              { num: '10kg', label: '最大積載量' },
              { num: '65km/h', label: '最大飛行速度' },
              { num: '30min', label: '連続飛行時間' },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 border border-white/10 rounded-2xl">
                <div className="text-3xl font-bold text-blue-300 mb-2">{s.num}</div>
                <div className="text-white/50 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone/disaster" className="text-sm text-sky hover:underline">← 前のサービス：災害支援</Link>
          <Link href="/drone/wildlife" className="text-sm text-sky hover:underline">次のサービス：クマ・シカ監視 →</Link>
        </div>
      </section>
    </>
  );
}
