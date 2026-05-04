export default function AccessPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Access</div>
          <h1 className="text-5xl font-serif font-bold text-white">アクセス</h1>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Address */}
          <div className="mb-12">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Location</div>
            <h3 className="text-2xl font-serif font-bold text-navy mb-2">〒329-2441 栃木県塩谷郡塩谷町船生5991-1</h3>
            <p className="text-base text-gray-500">（旧塩谷町立船生西小学校）</p>
          </div>

          {/* Google Maps Link */}
          <a
            href="https://maps.google.com/?q=栃木県塩谷郡塩谷町船生5991-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sky hover:text-navy text-base mb-8 transition-colors"
          >
            📍 Googleマップで場所を確認する（別ウィンドウ）
          </a>

          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-sm mb-12 border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3208.5!2d139.8!3d36.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ1JzAwLjAiTiAxMznCsDQ4JzAwLjAiRQ!5e0!3m2!1sja!2sjp!4v1"
              width="100%"
              height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Routes */}
          <div className="mt-12">
            <h3 className="text-2xl font-serif font-bold text-navy mb-8 pb-4 border-b-2 border-sky">公共交通機関でお越しの場合</h3>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  from: '東京',
                  steps: [
                    'JR東北新幹線（約50分）／JR宇都宮線（約2時間）→ 宇都宮',
                    '関東自動車バス O1系統（約1時間20分）→ 船生（バス停）',
                    '弊社送迎 約5分',
                  ],
                  time: '計 約2.5h',
                },
                {
                  from: '仙台',
                  steps: [
                    'JR東北新幹線（1時間10分）→ 大宮 → 宇都宮',
                    '関東自動車バス O1系統 → 船生（バス停）',
                    '弊社送迎 約5分',
                  ],
                  time: '計 約3h',
                },
                {
                  from: '浅草・新宿',
                  steps: [
                    '特急リバティ会津・スペーシア（約2時間）→ 新高徳',
                    '弊社送迎 約10分',
                  ],
                  time: '計 約2h',
                },
                {
                  from: '日光',
                  steps: [
                    'JR日光線（約30分）→ 鬼怒川温泉駅',
                    '弊社送迎 約35分',
                  ],
                  time: '計 約1.5h',
                },
              ].map((route, i) => (
                <div key={i} className="bg-off-white rounded p-6 flex items-start gap-4">
                  <div className="font-bold text-navy min-w-fit text-base">{route.from}</div>
                  <div className="text-sky text-xl">→</div>
                  <div className="flex-1">
                    {route.steps.map((step, j) => (
                      <div key={j} className="text-sm text-gray-500 mb-1 last:mb-0">{step}</div>
                    ))}
                  </div>
                  <div className="font-bold text-sky text-sm flex-shrink-0 whitespace-nowrap">{route.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
