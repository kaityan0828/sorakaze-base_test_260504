import Link from 'next/link';

export default function SmartAgriPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-teal-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-teal-300 mb-4">07-06 / ドローン活用 › スマート農業</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            データで農業を変える、<br />
            <span className="text-teal-300">次世代のスマートファーム</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            マルチスペクトルカメラ・センサー・AIを組み合わせた圃場管理システムで、収穫量アップ・コスト削減・省力化を同時に実現します。
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: '📡', title: 'センシング', sub: '圃場の現状を把握', items: ['マルチスペクトル撮影（NDVI/NDRE）', '土壌センサーデータ取得', 'RGB高解像度撮影', '3Dポイントクラウド生成'] },
              { icon: '🤖', title: 'AI解析', sub: 'データから知見を抽出', items: ['生育ムラ・病虫害の自動検出', '施肥マップ・収量予測', '前年比較・時系列分析', '異常エリアのアラート通知'] },
              { icon: '🌾', title: 'アクション', sub: '知見を農作業に活かす', items: ['可変施肥（サイトスペシフィック農業）', '狙い打ち農薬散布', '収穫時期の最適化', '営農計画・作付け提案'] },
            ].map((s, i) => (
              <div key={i} className="bg-teal-50 border border-teal-100 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-4xl">{s.icon}</span>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-navy">{s.title}</h3>
                    <p className="text-teal-600 text-xs">{s.sub}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {s.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-teal-500 mt-0.5 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <h2 className="text-3xl font-serif font-bold text-navy text-center mb-10">導入効果（実証データ）</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { num: '+15%', label: '収穫量アップ', icon: '📈' },
              { num: '-30%', label: '農薬使用量削減', icon: '🌿' },
              { num: '-40%', label: '肥料コスト削減', icon: '💰' },
              { num: '×5', label: '圃場診断スピード', icon: '⚡' },
            ].map((m, i) => (
              <div key={i} className="bg-white border border-teal-100 rounded-2xl p-6 text-center hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{m.icon}</div>
                <div className="text-3xl font-bold text-teal-600 mb-1">{m.num}</div>
                <div className="text-gray-500 text-sm">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-white text-center mb-12">導入プラン</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'スターター', price: '¥50,000〜/年', for: '〜3ha / 個人農家', features: ['年2回 圃場センシング', 'NDVI生育マップ', '報告書PDF', 'メールサポート'], color: 'border-white/20' },
              { name: 'スタンダード', price: '¥120,000〜/年', for: '〜10ha / 農業法人', features: ['年4回 センシング', 'AI病虫害検出', '施肥・防除マップ', '月次レポート', '電話サポート'], color: 'border-teal-400 bg-teal-400/5', badge: '人気' },
              { name: 'プレミアム', price: '要お見積もり', for: '10ha超 / 農協・行政', features: ['月次センシング', 'リアルタイムモニタリング', 'カスタム分析', '専任担当者', '補助金申請支援'], color: 'border-white/20' },
            ].map((plan, i) => (
              <div key={i} className={`border ${plan.color} rounded-2xl p-6 relative`}>
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-400 text-white text-xs px-3 py-1 rounded-full font-bold">{plan.badge}</span>
                )}
                <h3 className="text-xl font-serif font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-white/40 text-xs mb-4">{plan.for}</p>
                <p className="text-2xl font-bold text-teal-300 mb-5">{plan.price}</p>
                <ul className="space-y-2.5">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-white/70 text-sm">
                      <span className="text-teal-400 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="block mt-6 text-center py-2.5 border border-teal-400/50 text-teal-300 rounded-xl text-sm hover:bg-teal-400 hover:text-white transition-all">
                  お問い合わせ
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone/agri-spray" className="text-sm text-sky hover:underline">← 前のサービス：農薬散布</Link>
          <Link href="/drone" className="text-sm text-sky hover:underline">ドローン活用一覧に戻る</Link>
        </div>
      </section>
    </>
  );
}
