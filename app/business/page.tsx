'use client';

import { useState } from 'react';

export default function BusinessPage() {
  const [activeTab, setActiveTab] = useState('sky');

  const tabs = [
    { id: 'sky', label: 'スカイモビリティ' },
    { id: 'office', label: 'オフィス事業' },
    { id: 'rental', label: 'レンタルスペース' },
    { id: 'stay', label: '宿泊事業' },
  ];

  const content = {
    sky: {
      title: 'スカイモビリティ事業',
      tagline: '「空」のフィールドを使い、塩谷をもっともっと力強く住みやすくする',
      eVTOLInfo: 'eVTOL（電動垂直離着陸機）は、電動で垂直に離着陸でき、固定翼機のような高速飛行も可能な次世代航空機です。航空法第79条に定義される「Vertiport」と呼ばれる特定の基地から運用されます。ヘリポートのように専門的な操作が不要で、より安全で低騒音な運用が実現できます。',
      items: [
        {
          num: '01',
          title: '災害時対応',
          sub: '豪雨や大地震等の災害時、ドローンを使った緊急物資の輸送を行います',
          desc: '町域の北半分を山地が占める塩谷町では、災害で道路が不通になった際、食料や医薬品などの物資輸送が困難になることが想定されます。山間部は高齢化率が高い傾向があるため、道路の復旧を待たない、迅速な初動対応が強く求められます。\n\nそこでそらかぜBaseでは、ドローンを使い、いち早く山間集落への物資輸送を行います。2025年度には国土交通省の補助を受けて実証実験を行いました。',
        },
        {
          num: '02',
          title: 'スマート農業支援',
          sub: '周辺エリアの農家からの委託を受け、ドローンを使った防除・施肥を行います',
          desc: '塩谷町は農業従事者の高齢化と担い手不足が慢性的な課題となっており、農作業の効率化・省人化が求められています。ドローンによる農薬や肥料の散布を代行し、「田んぼ1枚」からの請負が可能です。',
        },
        {
          num: '03',
          title: 'クマ害獣監視',
          sub: '人里に下りる前段階でクマ出没を検知し、地域住民への注意喚起につなげます',
          desc: '近年、山から下りてくるクマの目撃・人身事故の件数が全国的に増加しており、塩谷町も例外ではありません。そこでそらかぜBaseでは、山地が人里に接するゾーンにドローンを定期的に飛ばし、赤外線カメラでクマの出没を検知します。',
        },
        {
          num: '04',
          title: '地域向けイベント企画・運営',
          sub: 'もっと「空」にワクワクするイベントを実施します',
          desc: '直近では、熱気球イベント「しおや そらふわ」で空中散歩を楽しんでいただいたり、ドローン体験イベント「ドローンワクワク教室」でドローンの仕組みや楽しさを知っていただいたりしております。',
        },
      ],
    },
    office: {
      title: 'オフィス事業',
      tagline: '旧校舎の教室を活かした、静かで広いワークスペース',
      items: [
        {
          num: '01',
          title: '個室オフィス貸出',
          desc: '法人と個人事業主を対象に、校舎の個室を割り当て、個室オフィスとして使用いただきます。ご興味のある方はお気軽にお問い合わせください。',
        },
        {
          num: '02',
          title: 'シェアオフィス貸出',
          desc: '法人と個人事業主を対象に、大きめの教室を使ったシェアオフィスに入居いただきます。ご興味のある方はお気軽にお問い合わせください。',
        },
      ],
      cta: {
        text: 'ご相談・ご見学はこちら',
        email: 'sorakazebase@gmail.com',
      },
    },
    rental: {
      title: 'レンタルスペース・スタジオ事業',
      tagline: '旧体育館・教室をイベント・撮影・ワークショップに',
      isComingSoon: true,
    },
    stay: {
      title: '宿泊事業',
      tagline: '旧小学校での滞在を通じて自分に立ち返る時間をご提供します',
      desc: '現代社会で少し疲れた人のための"羽休め"を提供する宿泊施設として、旧校舎をリノベーションした唯一無二の宿泊体験を計画しています。',
      openDate: '2027年開業予定',
    },
  };

  const activeContent = content[activeTab as keyof typeof content];

  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Business</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-2">事業紹介</h1>
          <p className="text-white/60 text-base">「空」のフィールドを使い、塩谷をもっともっと力強く住みやすくする</p>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-0 bg-off-white rounded-lg overflow-hidden mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-4 text-sm font-medium transition-all duration-350 ${
                  activeTab === tab.id
                    ? 'bg-navy text-white'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'sky' && activeContent && 'items' in activeContent && (
            <div>
              <div className="mb-12">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Business 01</div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-3">{(activeContent as any).title}</h2>
                <p className="text-lg text-sky font-medium">{(activeContent as any).tagline}</p>
              </div>

              {/* eVTOL Info Box */}
              <div className="bg-sky/10 border border-sky/30 rounded-lg p-8 mb-8">
                <h3 className="font-bold text-navy mb-3">💡 eVTOLについて</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {(activeContent as any).eVTOLInfo}
                </p>
              </div>

              <div className="space-y-8">
                {(activeContent as any).items?.map((item: any, i: number) => (
                  <div key={i} className="bg-off-white rounded-lg border-l-4 border-sky p-8">
                    <div className="text-4xl font-bold text-sky/20 mb-2">{item.num}</div>
                    <h3 className="text-xl font-serif font-bold text-navy mb-2">{item.title}</h3>
                    {item.sub && <p className="text-sm text-sky font-medium mb-4">{item.sub}</p>}
                    <p className="text-base text-gray-500 leading-relaxed whitespace-pre-line">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'office' && activeContent && 'items' in activeContent && (
            <div>
              <div className="mb-12">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Business 02</div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-3">{(activeContent as any).title}</h2>
                <p className="text-lg text-sky font-medium">{(activeContent as any).tagline}</p>
              </div>

              <div className="space-y-8 mb-12">
                {(activeContent as any).items?.map((item: any, i: number) => (
                  <div key={i} className="bg-off-white rounded-lg border-l-4 border-sky p-8">
                    <div className="text-2xl font-bold text-sky/20 mb-2">{item.num}</div>
                    <h3 className="text-xl font-serif font-bold text-navy mb-3">{item.title}</h3>
                    <p className="text-base text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {(activeContent as any).cta && (
                <div className="bg-off-white rounded-lg p-8 text-center">
                  <p className="text-sm text-gray-500 mb-2">{(activeContent as any).cta.text}</p>
                  <a href={`mailto:${(activeContent as any).cta.email}`} className="text-2xl font-bold text-navy font-serif">
                    {(activeContent as any).cta.email}
                  </a>
                </div>
              )}
            </div>
          )}

          {activeTab === 'rental' && activeContent && (
            <div>
              <div className="mb-12">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Business 03</div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-3">{(activeContent as any).title}</h2>
                <p className="text-lg text-sky font-medium">{(activeContent as any).tagline}</p>
              </div>

              <div className="bg-off-white border-2 border-dashed border-gray-100 rounded-lg p-16 text-center">
                <p className="text-4xl mb-4">🚧</p>
                <p className="text-lg text-gray-300 mb-2">準備中</p>
                <p className="text-sm text-gray-300">詳細は近日公開予定です。お問い合わせはメールにてご連絡ください。</p>
              </div>
            </div>
          )}

          {activeTab === 'stay' && activeContent && (
            <div>
              <div className="mb-12">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Business 04</div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-3">{(activeContent as any).title}</h2>
                <p className="text-lg text-sky font-medium">{(activeContent as any).tagline}</p>
              </div>

              <div className="bg-off-white rounded-lg p-8 mb-8">
                <p className="text-base text-gray-500 leading-relaxed text-lg">
                  {(activeContent as any).desc}
                </p>
              </div>

              <div className="bg-off-white border-2 border-dashed border-gray-100 rounded-lg p-8 text-center">
                <p className="text-base text-sky font-bold font-serif">{(activeContent as any).openDate}</p>
                <p className="text-sm text-gray-500 mt-2">開業に関する最新情報はSNSやお知らせでご案内いたします。</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
