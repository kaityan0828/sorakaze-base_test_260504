import Link from 'next/link';

export default function WildlifePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-amber-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-amber-300 mb-4">07-03 / ドローン活用 › クマ・シカ監視</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空から見守る、<br />
            <span className="text-amber-300">農林と人の安全</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            サーマルカメラとAI画像解析を組み合わせ、クマ・シカなど有害獣の行動域・群れを広域でリアルタイム追跡。農業被害・人身事故を未然に防ぎます。
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-amber-500 mb-3">Service Detail</div>
            <h2 className="text-4xl font-serif font-bold text-navy">監視サービスの詳細</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🔭', title: 'サーマルカメラ広域監視', desc: '赤外線カメラで夜間・早朝の動物を検知。熊1頭の体温を数百m先から識別し、農地への接近をリアルタイム通知。', spec: '感知距離：最大500m' },
              { icon: '🤖', title: 'AI個体識別・行動解析', desc: 'AIが映像から個体数・種別・移動方向を自動解析。過去データと照合し、出没パターンを予測。', spec: '識別精度：98%以上（実証値）' },
              { icon: '📍', title: '生息域マッピング', desc: '複数フライトのデータを累積し、クマ・シカの行動域を地図上に可視化。農地・集落の防護計画に活用。', spec: 'GISデータ出力対応' },
              { icon: '🚨', title: 'リアルタイムアラート', desc: '農地・集落から500m以内に接近した場合、自動でSMS・アプリ通知。地域住民に即座に情報共有。', spec: 'LINE通知・SMS対応' },
              { icon: '📅', title: 'ルーティン巡回飛行', desc: '早朝・夕方の活動時間帯に合わせた定期巡回。週次レポートで農家・自治体に出没状況を報告。', spec: '週次レポート付き' },
              { icon: '🌐', title: '自治体・農協との連携', desc: '有害獣対策の予算・補助金活用をサポート。捕獲業者・猟友会との連絡調整も代行可能。', spec: '補助金申請支援' },
            ].map((s, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-amber-100 transition-all">
                <span className="text-4xl block mb-4">{s.icon}</span>
                <h3 className="text-lg font-serif font-bold text-navy mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-xs bg-amber-50 text-amber-600 px-3 py-1 rounded-full">{s.spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-amber-50 py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-navy text-center mb-10">導入効果の目安</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '60%', label: '農業被害額の削減', desc: '圃場への被害侵入を事前検知・追い払いで大幅削減' },
              { num: '80%', label: '見回り工数の削減', desc: 'ドローン巡回で人力見回り回数を大幅削減' },
              { num: '48時間', label: '行動域データ生成', desc: '初回フライトから48時間でクマの行動域マップ完成' },
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 text-center border border-amber-100">
                <div className="text-4xl font-bold text-amber-600 mb-2">{r.num}</div>
                <div className="text-navy font-semibold mb-2">{r.label}</div>
                <div className="text-gray-400 text-sm">{r.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <Link href="/drone/logistics" className="text-sm text-sky hover:underline">← 前のサービス：物流・配送</Link>
          <Link href="/drone/aerial" className="text-sm text-sky hover:underline">次のサービス：空撮・測量 →</Link>
        </div>
      </section>
    </>
  );
}
