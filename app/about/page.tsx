export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">About</div>
          <h1 className="text-5xl font-serif font-bold text-white">そらかぜBaseとは</h1>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Left Column - Text */}
            <div className="lg:col-span-2">
              <div className="text-xs font-bold tracking-widest uppercase text-sky mb-6">Overview</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-6">そらかぜBaseの概要</h2>

              <div className="space-y-6 text-base text-gray-500 leading-relaxed">
                <p>
                  栃木県塩谷町船生は、西に山岳信仰の聖地・日光連山、北に名水「尚仁沢湧水」を育む高原山を望む、自然豊かな地域です。かつて江戸時代には、鬼怒川を行き交う船のための船着き場「船生船場」が置かれ、舟運の要衝として多くの船が行き交っていました。
                </p>
                <p>
                  明治25年（1892年）、この地に「船生尋常小学校」の分校「船生尋常小学西校」が設立されます。その後、昭和23年（1948年）に「船生西小学校」として独立開校し、約120年にわたり地域の子どもたちを見守る存在であり続けました。しかし、平成23年（2011年）の春、惜しまれながらも廃校となります。
                </p>
                <p>
                  廃校後、活用方法が定まらないままだった校舎とグラウンド。転機となったのは、令和7年（2025年）に塩谷町が実施した民間利活用の公募です。KIPプランニング合同会社が提案した「スカイモビリティの基地（そらかぜBase）」構想が採択され、新たな一歩を踏み出しました。
                </p>
                <p>
                  「そらかぜBase」は、ドローンや熱気球、将来的にはeVTOL（空飛ぶクルマ）といったスカイモビリティの拠点機能を主軸にしつつ、法人・個人向けのオフィス事業や、現代社会で少し疲れた人のための"羽休め"を提供する宿泊事業など、複合的な機能を持つ場として展開していきます。
                </p>

                {/* Quote Box */}
                <div className="bg-navy rounded-lg border-l-4 border-sky p-8 mt-8">
                  <p className="text-white/85 font-serif text-base leading-relaxed mb-4">
                    学校としての記憶が残る校舎とグラウンドに、新しい価値を吹き込む。かつて江戸へ向けて船が漕ぎ出していたこの場所を、今度は未来へと飛び立つ拠点へ。
                  </p>
                  <strong className="text-sky-light text-base">「そらかぜBase」は、ここから挑戦を続けていきます。</strong>
                </div>
              </div>
            </div>

            {/* Right Column - Timeline */}
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky mb-6">History</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-8">ヒストリー</h2>

              <div className="relative pl-8 space-y-12">
                {/* Timeline Line */}
                <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-gray-100" />

                {[
                  { year: '1892', event: '分校設置', desc: '船生尋常小学校の分校「船生尋常小学西校」として設置される。' },
                  { year: '1948', event: '船生西小開校', desc: '船生小学校から分離し、「船生西小学校」として独立開校する。' },
                  { year: '2001', event: '現校舎竣工', desc: '現在の鉄筋コンクリート造の校舎が竣工し、使用を開始する。' },
                  { year: '2011', event: '船生西小廃校', desc: '少子化による学校再編に伴い、船生小学校に統合される形で廃校となる。' },
                  { year: '2025', event: 'そらかぜBase設立', desc: 'KIPプランニング合同会社が「スカイモビリティの基地」構想を提案、合意・採択される。', isFuture: true },
                  { year: '2027', event: '宿泊事業開業予定', desc: '旧校舎をリノベーションした宿泊施設の開業を予定。', isFuture: true },
                ].map((item, i) => (
                  <div key={i} className="relative pb-8 last:pb-0">
                    <div className={`absolute left-[-34px] w-4 h-4 rounded-full border-4 border-white ${
                      item.isFuture ? 'bg-accent' : 'bg-sky'
                    }`} style={{
                      boxShadow: item.isFuture ? `0 0 0 2px #60c0a0` : `0 0 0 2px #4da8da`
                    }} />
                    <div className={`text-2xl font-bold ${item.isFuture ? 'text-sky' : 'text-navy'}`}>
                      {item.year}
                    </div>
                    <div className="text-sm font-bold text-gray-700 mt-1">{item.event}</div>
                    <div className="text-sm text-gray-500 mt-2 leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
