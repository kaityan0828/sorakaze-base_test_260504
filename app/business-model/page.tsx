export default function BusinessModelPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Business Model</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-2">ビジネスモデル</h1>
          <p className="text-white/60">栃木スカイモビリティネットワーク構想の全体像</p>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Vision */}
          <div className="mb-20">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">Vision</div>
            <h2 className="text-3xl font-serif font-bold text-navy mb-6">
              空がつなぐ、たくましい街「栃木」
            </h2>
            <p className="text-lg text-sky font-semibold mb-4">
              "Redefining the city networks through the sky"
            </p>
            <p className="text-base text-gray-500 leading-relaxed max-w-2xl">
              スカイモビリティを活用し、地域課題の解決、経済の活性化、そして新たな価値創造を実現する栃木の未来へ向けた基地構想です。
            </p>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: '🏥',
                title: '医療・災害対応',
                desc: '空飛ぶ救急搬送システムにより、迅速な医療対応と災害時の支援を実現します。',
              },
              {
                icon: '👁️',
                title: '観光・ビジネス',
                desc: 'eVTOLを活用した新しい観光体験とビジネス機会を創出します。',
              },
              {
                icon: '🌍',
                title: 'スマート流通',
                desc: '新たな物流段階による流通革命で地域経済を活性化させます。',
              },
            ].map((pillar, i) => (
              <div key={i} className="bg-off-white rounded-lg p-8 border border-gray-100">
                <div className="text-4xl mb-4">{pillar.icon}</div>
                <h3 className="text-lg font-serif font-bold text-navy mb-3">{pillar.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Promotion System */}
          <div className="mb-20">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">推進体制</div>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8">運営構造</h2>
            
            <div className="bg-off-white rounded-lg p-8 border border-gray-100">
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-navy mb-3">🎯 事業を実現する側</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-4">
                    <div className="flex items-start gap-3">
                      <span className="text-sky font-bold">①</span>
                      <div>
                        <p className="font-semibold text-navy">スカイモビリティ事業</p>
                        <p className="text-sm text-gray-500">eVTOL・ドローン運用</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-sky font-bold">②</span>
                      <div>
                        <p className="font-semibold text-navy">宿泊事業</p>
                        <p className="text-sm text-gray-500">旧校舎リノベーション</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-sky font-bold">③</span>
                      <div>
                        <p className="font-semibold text-navy">ビジネスオフィス事業</p>
                        <p className="text-sm text-gray-500">共有スペース提供</p>
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-gray-200" />

                <div>
                  <h3 className="text-base font-bold text-navy mb-3">🏢 経営を安定させる側</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-4">
                    <div className="flex items-start gap-3">
                      <span className="text-accent font-bold">運営</span>
                      <div>
                        <p className="font-semibold text-navy">KIPプランニング合同会社</p>
                        <p className="text-sm text-gray-500">Salt Valley Base</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-accent font-bold">デザイン</span>
                      <div>
                        <p className="font-semibold text-navy">DIP（施設デザイン）</p>
                        <p className="text-sm text-gray-500">設計・施工管理</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Programs */}
          <div className="mb-20">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">Project Programs</div>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8">ビジネスプログラム（全8プロジェクト）</h2>
            
            <div className="space-y-4">
              {[
                { id: 'PJT-001', name: '塩谷会の構想、提案', phase: '準備期' },
                { id: 'PJT-002', name: 'ドローンによる運用機能づくり', phase: '準備期' },
                { id: 'PJT-003', name: '2人乗りeVTOLによるヒト移送', phase: 'Phase1' },
                { id: 'PJT-004', name: '6人乗りeVTOLによるヒト輸送ビジネス', phase: '立ち上げ期' },
                { id: 'PJT-005', name: '空の救急（Air Ambulance）運用', phase: 'Phase2' },
                { id: 'PJT-006', name: '農業患者のJet 長距離輸送', phase: 'Phase2' },
                { id: 'PJT-007', name: 'ポート、空港運用ビジネス', phase: '完成期' },
                { id: 'PJT-008', name: 'スカイモビリティネットワークモデル実効化', phase: '~2034年' },
              ].map((project, i) => (
                <div key={i} className="bg-off-white rounded p-4 border-l-4 border-sky">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-navy">{project.id}</div>
                      <p className="text-sm text-gray-500">{project.name}</p>
                    </div>
                    <span className="bg-sky/10 text-sky px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      {project.phase}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
              <p className="text-sm text-blue-900">
                ℹ️ 上記プログラムを10年間で構築する方針で、2034年の完成を目指しています。
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">Timeline</div>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8">展開日程概略</h2>
            
            <div className="space-y-4">
              {[
                { period: '2025/5-6月', event: '物件の状況確認と詳細な基本構想、事業許可の検討分析' },
                { period: '2025/8月', event: '塩谷町との契約締結、STEP1事業開始（アドラクション施設、キャンプ施設、賃貸講座・賃倉庫・賃車車）' },
                { period: '2025/9-9月', event: '補助金・助成金の申請' },
                { period: '2025/12月', event: 'STEP2事業開始' },
                { period: '2027/09月', event: '事業戸平化' },
                { period: '2027/10月', event: 'STEP3事業準備' },
                { period: '2028/10月', event: 'STEP3事業開始' },
                { period: '2030/09月', event: 'STEP3事業開平化' },
                { period: '2045/09月', event: '利活期間終了、継続利用検討' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="min-w-fit">
                    <div className="font-bold text-sky">{item.period}</div>
                  </div>
                  <div className="pb-6 border-l border-gray-200 pl-6">
                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contributions to Shioya */}
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-4">Contributions</div>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8">塩谷町への貢献</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: '経済の活性化',
                  items: ['新たな雇用創出', '観光客の誘致', 'ビジネス機会創出', '関連産業集積'],
                },
                {
                  title: '課題の解決',
                  items: ['新たな物流段階', '新たな交通段階', '救急医療・防災力向上', 'コミュニティ活性化'],
                },
                {
                  title: 'イメージ向上',
                  items: ['先進的取組みによるイメージアップ', '既存観光資産との連携', '新たな交流解説の創出'],
                },
                {
                  title: '環境配慮',
                  items: ['低炭素移動手段としての役割活発', '既存スカイモビリティに比べ低騒音'],
                },
              ].map((contribution, i) => (
                <div key={i} className="bg-off-white rounded-lg p-8 border border-gray-100">
                  <h3 className="text-lg font-serif font-bold text-navy mb-4">{contribution.title}</h3>
                  <ul className="space-y-2">
                    {contribution.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-500">
                        <span className="text-sky font-bold mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-navy text-white rounded-lg p-8 mt-12 text-center">
              <p className="text-lg leading-relaxed">
                当事業により塩谷町役場と密接に連携し、地域層戸を図り、<br />
                かつ地域企業を活用し、塩谷町活性化に貢献してまいります。
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
