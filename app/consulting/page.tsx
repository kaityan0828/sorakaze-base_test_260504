import Link from 'next/link';

const cases = [
  { title: '地方自治体 DX推進支援', category: '公共・行政', result: 'システム導入コスト30%削減', desc: '複数部署にまたがるDXプロジェクトのPM支援。要件定義からベンダー選定・移行まで一貫して伴走。' },
  { title: '製造業 新工場立上げPM', category: '製造業', result: '工期2ヶ月前倒し達成', desc: '設計・施工・機器搬入・試運転まで200名超のステークホルダーを統合管理。コスト・QCD全項目達成。' },
  { title: 'スタートアップ プロダクト開発', category: 'IT・SaaS', result: 'MVP 3ヶ月でリリース', desc: 'エンジニア・デザイナー・営業の橋渡し役として機能。スプリント設計からリリース戦略まで支援。' },
  { title: '農業法人 スマート農業導入', category: '農業・地域', result: '作業時間40%削減', desc: 'ドローン・センサー・クラウド管理ツールの選定・導入・スタッフ教育まで。補助金申請支援も実施。' },
];

const services = [
  { icon: '📋', title: 'PMO構築・支援', desc: 'プロジェクト管理体制の設計から運用定着まで。ツール導入・プロセス設計・報告体制の整備を包括支援。' },
  { icon: '🎯', title: '要件定義・PoC支援', desc: '事業課題の整理から要件定義・概念実証（PoC）まで。ビジネスとITをつなぐ実践的支援。' },
  { icon: '🤝', title: 'ベンダーマネジメント', desc: 'RFP作成・ベンダー選定・契約交渉・進捗管理・品質確保。外部委託を最大限に活かす体制づくり。' },
  { icon: '🌱', title: '地域特化 事業開発', desc: '栃木県・塩谷町を中心に、地方創生・スカイモビリティ・農業DXの事業計画立案から実行まで。' },
];

export default function ConsultingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy to-blue-900 pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">01 / PMコンサルティング</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            プロジェクトの成功を、<br />
            <span className="text-sky">共に実現する</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            事業計画・プロジェクトマネジメントの専門知識と、地域・空の分野における実践経験を組み合わせた独自のコンサルティングサービス。
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-sky text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-sky/80 transition-all">
              無料相談を申込む →
            </Link>
            <a href="#cases" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-white/8 transition-all">
              導入事例を見る
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy py-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: '50+', label: '支援プロジェクト実績' },
            { num: '98%', label: 'クライアント満足度' },
            { num: '15年', label: 'PM実務経験' },
            { num: '10', label: '対応業界数' },
          ].map((s, i) => (
            <div key={i} className="text-center p-6 border border-white/10 rounded-xl">
              <div className="text-3xl font-bold text-sky mb-1">{s.num}</div>
              <div className="text-white/60 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Services</div>
            <h2 className="text-4xl font-serif font-bold text-navy">サービス内容</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <div key={i} className="flex gap-5 p-6 border border-gray-100 rounded-xl hover:shadow-md hover:border-sky/30 transition-all">
                <span className="text-4xl flex-shrink-0">{s.icon}</span>
                <div>
                  <h3 className="text-lg font-serif font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="bg-off-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Case Studies</div>
            <h2 className="text-4xl font-serif font-bold text-navy">導入事例</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((c, i) => (
              <div key={i} className="bg-white rounded-xl p-7 border border-gray-100 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs bg-sky/10 text-sky px-3 py-1 rounded-full font-semibold">{c.category}</span>
                  <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">{c.result}</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-navy mb-3">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Process</div>
            <h2 className="text-4xl font-serif font-bold text-navy">支援の流れ</h2>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 bg-sky/20" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: '無料相談', desc: '課題・目標・現状をヒアリング。30分〜1時間のオンライン相談。' },
                { step: '02', title: '提案・見積', desc: 'ヒアリング内容を元に支援プランと費用感をご提案。' },
                { step: '03', title: '契約・着手', desc: '合意後すみやかにキックオフ。プロジェクト計画を策定。' },
                { step: '04', title: '伴走支援', desc: '定例MTG・報告書・課題管理を通じて目標達成まで継続支援。' },
              ].map((p, i) => (
                <div key={i} className="text-center relative">
                  <div className="w-16 h-16 bg-sky rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg relative z-10">
                    {p.step}
                  </div>
                  <h3 className="font-serif font-bold text-navy mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">まずは無料相談から</h2>
          <p className="text-white/60 mb-8">プロジェクトの規模・フェーズに関わらずお気軽にご相談ください。</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-sky text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-sky/80 transition-all">
            お問い合わせ・無料相談 →
          </Link>
        </div>
      </section>
    </>
  );
}
