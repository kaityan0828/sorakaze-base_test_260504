import Link from 'next/link';

export default function AgriSprayPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-green-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-green-300 mb-4">07-05 / ドローン活用 › 農薬散布</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            農家の負担を軽減する、<br />
            <span className="text-green-300">精密空中散布</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            大型農業ドローンによる精密農薬散布で、散布時間を最大80%削減。急傾斜地・大規模水田にも対応し、農薬使用量と農家の体力的負担を大幅に減らします。
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <h2 className="text-4xl font-serif font-bold text-navy">農薬散布の強み</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: '圧倒的スピード', desc: '10aあたり約7〜10分で散布完了。人力散布の10倍のスピードで大面積にも対応。', spec: '10a / 7〜10分' },
              { icon: '🎯', title: '精密散布でムラなし', desc: 'GPS自動飛行で散布量・散布幅を均一に制御。農薬の過少・過多を防ぎ品質向上に貢献。', spec: '散布精度 ±1m以内' },
              { icon: '🏔️', title: '急傾斜地・棚田対応', desc: '人が立てない急傾斜の棚田・畑でも安全に散布。担い手不足の農村を空から支えます。', spec: '傾斜角30°以上OK' },
              { icon: '🌿', title: '農薬使用量30%削減', desc: '適切な量を均一に散布することで、過剰な農薬使用を抑制。環境負荷を低減します。', spec: '低農薬・有機農法対応' },
              { icon: '💰', title: '補助金活用でお得に', desc: '農林水産省・自治体の農業DX補助金が利用可能。導入コストを最大50%軽減できる場合も。', spec: '補助金申請代行あり' },
              { icon: '📊', title: '散布記録・レポート', desc: '散布エリア・散布量・天候を自動記録。栽培履歴・GAP認証取得のデータとして活用可能。', spec: 'GAP・有機JAS対応' },
            ].map((s, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-green-100 transition-all">
                <span className="text-4xl block mb-4">{s.icon}</span>
                <h3 className="text-lg font-serif font-bold text-navy mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-xs bg-green-50 text-green-600 px-3 py-1 rounded-full">{s.spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-50 py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-navy text-center mb-10">対応作物・料金の目安</h2>
          <div className="bg-white rounded-2xl overflow-hidden border border-green-100">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="text-left px-6 py-4">作物</th>
                  <th className="text-center px-4 py-4">散布時期</th>
                  <th className="text-center px-4 py-4">1回あたり料金</th>
                  <th className="text-right px-6 py-4">備考</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { crop: '🌾 水稲', period: '6〜8月', price: '¥1,500〜/10a', note: '田植え後防除・穂いもち防除' },
                  { crop: '🫛 大豆', period: '7〜9月', price: '¥1,200〜/10a', note: 'カメムシ・ハスモンヨトウ対応' },
                  { crop: '🍎 果樹', period: '通年', price: '要お見積もり', note: '傾斜地・棚田対応' },
                  { crop: '🌿 牧草', period: '春〜秋', price: '¥800〜/10a', note: '大面積割引あり' },
                  { crop: '🌻 畑作', period: '通年', price: '¥1,000〜/10a', note: '除草剤・殺虫剤・殺菌剤対応' },
                ].map((r, i) => (
                  <tr key={i} className="hover:bg-green-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{r.crop}</td>
                    <td className="text-center px-4 py-4 text-gray-500">{r.period}</td>
                    <td className="text-center px-4 py-4 font-semibold text-green-600">{r.price}</td>
                    <td className="text-right px-6 py-4 text-gray-400 text-xs">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-xs mt-3">※ 農薬代は別途。10ha以上の大面積・年間契約は割引あり。まずはお見積もりください。</p>
        </div>
      </section>

      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone/aerial" className="text-sm text-sky hover:underline">← 前のサービス：空撮・測量</Link>
          <Link href="/drone/smart-agri" className="text-sm text-sky hover:underline">次のサービス：スマート農業 →</Link>
        </div>
      </section>
    </>
  );
}
