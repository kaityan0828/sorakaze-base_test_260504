import Link from 'next/link';
import Counter from '@/components/Counter';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-70px">
        {/* Background */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-navy via-navy-mid to-navy-light"
          style={{
            backgroundImage: `
              linear-gradient(135deg, #0d1b2e 0%, #182c45 40%, #1a3a6e 100%),
              url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='60' y2='60' stroke='white' stroke-width='1' opacity='0.04'/%3E%3C/svg%3E")
            `,
          }}
        />

        {/* Hero Photo Overlay */}
        <div
          className="absolute right-0 top-0 bottom-0 w-3/5 opacity-30 md:opacity-100 md:opacity-30 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80')`,
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-navy/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full py-32">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-sky/15 border border-sky/30 text-sky-light px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-sky animate-pulse" />
              Tochigi / Shioya-machi
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              旧小学校を<br />
              <span className="text-sky">新たな拠点</span>へ
            </h1>

            {/* Description */}
            <p className="text-base text-white/75 max-w-md mb-8 leading-relaxed">
              栃木県塩谷町の旧船生西小学校が、スカイモビリティ・ビジネス・滞在の地域拠点「そらかぜBase」へ生まれ変わります。
            </p>

            {/* CTAs */}
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-sky text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-sky-light hover:shadow-lg hover:translate-y-[-2px] transition-all duration-350 border-2 border-sky"
              >
                Learn More →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-transparent text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-white/8 hover:border-white transition-all duration-350 border-2 border-white/40"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs tracking-widest uppercase">
          <div className="w-0.5 h-10 bg-white/25 relative overflow-hidden">
            <div className="w-full h-full bg-sky animate-scroll-down" />
          </div>
          Scroll
        </div>
      </section>

      {/* News Ticker */}
      <div className="bg-sky py-3">
        <div className="max-w-7xl mx-auto px-8 flex items-center gap-6">
          <div className="bg-navy text-white px-3 py-1 rounded text-xs font-bold tracking-widest uppercase flex-shrink-0">
            New
          </div>
          <div className="overflow-hidden flex-1">
            <div className="whitespace-nowrap animate-marquee text-sm text-navy font-medium">
              2025年 国土交通省補助によりドローン実証実験を実施　／　2025年 KIPプランニング合同会社の「スカイモビリティの基地」構想が塩谷町に採択　／　2027年 宿泊事業開業予定　／　地域向けドローン体験イベント開催中
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0.5 bg-white/5 rounded-lg overflow-hidden">
            {[
              { num: '120', unit: '年', label: '学校として地域を守った歴史', desc: '1892〜2011年' },
              { num: '4', unit: '事業', label: '展開予定の複合事業領域', desc: 'スカイモビリティ・オフィス・宿泊など' },
              { num: '2025', unit: '年', label: 'そらかぜBase設立', desc: '民間利活用公募に採択' },
              { num: '2027', unit: '年', label: '宿泊事業開業予定', desc: '旧校舎をリノベーション' },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-navy-mid hover:bg-navy-light transition-colors duration-250 px-8 py-10 text-center reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-5xl font-bold text-sky mb-2 leading-none">
                  <span>{stat.num}</span>
                  <span className="text-2xl font-normal ml-1">{stat.unit}</span>
                </div>
                <div className="text-sm text-white/60 mb-1 font-sans">{stat.label}</div>
                <div className="text-xs text-white/35">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
        <Counter />
      </section>

      {/* 8 Portfolio Section */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">8 Business Portfolio</div>
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">そらかぜグループ 8つの事業</h2>
            <p className="text-base text-gray-500 max-w-2xl mx-auto">
              PMコンサルティングから施設貸出・EC・ドローン活用・eVTOL拠点運営まで、多彩な事業で地域の課題を解決します。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { num: '01', icon: '💼', title: 'PMコンサルティング', desc: '事業計画・プロジェクト管理のプロフェッショナルサービス。企業の成長を伴走支援します。', href: '/consulting', tag: '実施中', color: 'from-blue-900 to-blue-700', tagColor: 'bg-sky/15 text-sky' },
              { num: '02', icon: '🏫', title: 'そらかぜBase貸出', desc: '旧小学校を活用した施設・設備のレンタル。会議室・体育館・グラウンドを時間単位でご利用いただけます。', href: '/rental', tag: '予約受付中', color: 'from-teal-900 to-teal-700', tagColor: 'bg-accent/15 text-accent' },
              { num: '03', icon: '🎈', title: 'イベント業', desc: '熱気球体験・ドローン教室など空のアクティビティを企画運営。法人向けチームビルディングにも。', href: '/events', tag: '予約受付中', color: 'from-orange-900 to-orange-700', tagColor: 'bg-orange-100 text-orange-600' },
              { num: '04', icon: '🛒', title: '物販業（EC）', desc: 'ドローン関連機器・農産品・地域特産品のオンラインショップ。全国へお届けします。', href: '/shop', tag: 'オープン準備中', color: 'from-purple-900 to-purple-700', tagColor: 'bg-purple-100 text-purple-600' },
              { num: '05・06', icon: '🏡', title: '宿泊・飲食業', desc: '小林氏が手がける旧小学校リノベーション宿泊施設。自然と歴史に囲まれた体験型ステイ。', href: '/stay', tag: '2027年開業予定', color: 'from-green-900 to-green-700', tagColor: 'bg-gray-100 text-gray-500' },
              { num: '07', icon: '🚁', title: 'ドローン活用ビジネス', desc: '災害支援・物流・クマシカ監視・空撮・農薬散布・スマート農業の6分野でドローンを社会実装。', href: '/drone', tag: '実施中', color: 'from-sky-900 to-sky-700', tagColor: 'bg-sky/15 text-sky' },
              { num: '08', icon: '✈️', title: 'eVTOL離発着拠点運営', desc: '次世代空飛ぶクルマの離発着拠点として旧校舎グラウンドを整備。未来の空の交通を地域から。', href: '/evtol', tag: '準備中', color: 'from-indigo-900 to-indigo-700', tagColor: 'bg-indigo-100 text-indigo-600' },
            ].map((card, i) => (
              <Link
                key={i}
                href={card.href}
                className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`h-36 flex items-center justify-center bg-gradient-to-br ${card.color} relative overflow-hidden`}>
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{card.icon}</span>
                  <span className="absolute top-3 left-3 text-xs font-mono text-white/40 font-bold">{card.num}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-serif font-bold text-navy mb-2 leading-snug">{card.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3">{card.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${card.tagColor}`}>{card.tag}</span>
                    <span className="text-xs text-sky opacity-0 group-hover:opacity-100 transition-opacity">詳しく →</span>
                  </div>
                </div>
              </Link>
            ))}

            {/* Summary card */}
            <div className="bg-navy rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs text-sky font-bold tracking-widest uppercase mb-3">Group Vision</div>
                <p className="text-white font-serif text-lg font-bold leading-snug mb-4">
                  空がつなぐ、<br />たくましい街へ
                </p>
                <p className="text-white/60 text-xs leading-relaxed">
                  8つの事業が連携し、塩谷町から栃木県全域へスカイモビリティ文化を広げます。
                </p>
              </div>
              <Link href="/about" className="mt-6 text-center py-2.5 border border-sky/50 text-sky text-sm rounded-lg hover:bg-sky hover:text-white transition-all">
                グループ概要を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="bg-off-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">News & Topics</div>
            <h2 className="text-4xl font-serif font-bold text-navy">お知らせ</h2>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { date: '2025.10.15', cat: 'イベント', title: '「しおや そらふわ」熱気球イベント開催レポート' },
              { date: '2025.08.20', cat: '実証実験', title: '国土交通省補助によるドローン物資輸送実証実験を実施しました' },
              { date: '2025.07.01', cat: 'お知らせ', title: 'KIPプランニング合同会社、塩谷町の民間利活用公募に採択されました' },
              { date: '2025.06.05', cat: '体験', title: '「ドローンワクワク教室」第1回を開催。地域の子どもたち約30名が参加' },
              { date: '2025.05.10', cat: 'オフィス', title: '個室オフィス・シェアオフィスの入居募集を開始しました' },
              { date: '2025.04.01', cat: '農業', title: 'スマート農業支援事業：ドローン農薬散布の実証を開始' },
            ].map((news, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-lg p-6 hover:shadow-sm hover:border-sky-pale transition-all duration-350 reveal"
                style={{ animationDelay: `${(i % 3) * 0.1}s` }}
              >
                <div className="text-xs text-gray-300 mb-2">{news.date}</div>
                <div className="inline-block bg-sky/10 text-sky px-2 py-1 rounded text-xs font-bold mb-3">
                  {news.cat}
                </div>
                <h3 className="text-base text-navy font-semibold leading-relaxed">{news.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Model Section */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Strategic Plan</div>
              <h2 className="text-4xl font-serif font-bold text-white mb-6">ビジネスモデル</h2>
              <p className="text-white/75 text-base leading-relaxed mb-8">
                栃木スカイモビリティネットワーク構想に基づいた、長期的かつ持続可能なビジネスモデルを実現します。医療・観光・物流など、様々な領域でスカイモビリティを活用し、地域社会に貢献します。
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <span className="text-sky text-2xl leading-none">✓</span>
                  <div>
                    <p className="font-semibold text-white">10年間の段階的展開</p>
                    <p className="text-sm text-white/60">準備期から完成期へ</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-sky text-2xl leading-none">✓</span>
                  <div>
                    <p className="font-semibold text-white">複数の事業プログラム</p>
                    <p className="text-sm text-white/60">8つのプロジェクトを予定</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-sky text-2xl leading-none">✓</span>
                  <div>
                    <p className="font-semibold text-white">地域への大きな貢献</p>
                    <p className="text-sm text-white/60">経済活性化と課題解決</p>
                  </div>
                </div>
              </div>
              <Link
                href="/business-model"
                className="inline-flex items-center gap-2 bg-sky text-navy px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-sky-light hover:shadow-lg transition-all duration-350 border-2 border-sky"
              >
                詳しく見る →
              </Link>
            </div>
            <div className="bg-navy-light rounded-lg p-8 border border-white/10">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sky text-sm font-bold tracking-widest uppercase mb-2">ビジョン</h3>
                  <p className="text-xl font-serif font-bold text-white">
                    空がつなぐ、たくましい街「栃木」
                  </p>
                  <p className="text-white/60 text-sm mt-2">
                    "Redefining the city networks through the sky"
                  </p>
                </div>
                <hr className="border-white/10" />
                <div>
                  <h3 className="text-sky text-sm font-bold tracking-widest uppercase mb-3">3つの柱</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-accent text-lg">🏥</span>
                      <div>
                        <p className="font-semibold text-white text-sm">医療・災害対応</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-accent text-lg">👁️</span>
                      <div>
                        <p className="font-semibold text-white text-sm">観光・ビジネス</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-accent text-lg">🌍</span>
                      <div>
                        <p className="font-semibold text-white text-sm">スマート流通</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-20 px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Contact Us</div>
          <h2 className="text-4xl font-serif font-bold text-white mb-6">ご相談・見学はお気軽に</h2>
          <p className="text-white/65 text-base leading-relaxed mb-8">
            オフィス入居・イベント利用・地域連携など、まずはお気軽にお問い合わせください。
            <br />
            現地見学のご案内も随時受け付けております。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-sky text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-sky-light hover:shadow-lg transition-all duration-350 border-2 border-sky"
            >
              お問い合わせ →
            </Link>
            <Link
              href="/access"
              className="inline-flex items-center gap-2 bg-transparent text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-white/8 transition-all duration-350 border-2 border-white/40"
            >
              アクセスを確認
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
