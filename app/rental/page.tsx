'use client';

import Link from 'next/link';
import { useState } from 'react';

const facilities = [
  { id: 'gym', name: '旧体育館', capacity: '〜200名', area: '約600㎡', price: '¥15,000/時間', icon: '🏟️', desc: 'バスケットボールコート1面分。イベント・展示会・スポーツ利用に。ステージ設営も可能。', tags: ['イベント', '展示', 'スポーツ', 'スタジオ'] },
  { id: 'classroom-a', name: '教室A（大）', capacity: '〜40名', area: '約65㎡', price: '¥3,000/時間', icon: '🏫', desc: '旧小学校の教室を活用。ワークショップ・研修・セミナーに最適。プロジェクター・ホワイトボード完備。', tags: ['会議', 'セミナー', '研修', 'ワークショップ'] },
  { id: 'classroom-b', name: '教室B（中）', capacity: '〜20名', area: '約40㎡', price: '¥2,000/時間', icon: '📚', desc: '小人数でのミーティング・勉強会・撮影スタジオとして人気。自然光が入り快適な空間。', tags: ['ミーティング', '撮影', '勉強会'] },
  { id: 'ground', name: 'グラウンド', capacity: '〜500名', area: '約3,000㎡', price: '¥5,000/時間', icon: '🌿', desc: '広大な旧校庭。ドローン飛行・野外イベント・マルシェ・音楽フェスなど多目的に利用可能。', tags: ['野外イベント', 'ドローン', 'スポーツ', 'フェス'] },
  { id: 'kitchen', name: '調理室', capacity: '〜15名', area: '約35㎡', price: '¥2,500/時間', icon: '🍳', desc: '業務用設備を備えた調理室。料理教室・ケータリング準備・フードイベントの仕込みに。', tags: ['料理教室', 'ケータリング', 'フードイベント'] },
  { id: 'office', name: 'コワーキングスペース', capacity: '〜10名', area: '約30㎡', price: '¥500/時間', icon: '💻', desc: '高速Wi-Fi・電源完備の作業スペース。月額パックもあり。静かな自然環境でご集中いただけます。', tags: ['リモートワーク', 'コワーキング', '月額'] },
];

const DAYS = ['日', '月', '火', '水', '木', '金', '土'];
const BOOKED = [3, 7, 12, 15, 18, 22, 25];

function Calendar({ selectedDate, onSelect }: { selectedDate: number | null; onSelect: (d: number) => void }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  const cells: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-serif font-bold text-navy text-lg">{year}年 {monthNames[month]}</h3>
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-sky hover:text-sky transition-all">‹</button>
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-sky hover:text-sky transition-all">›</button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d, i) => (
          <div key={d} className={`text-center text-xs font-semibold py-1 ${i === 0 ? 'text-red-400' : i === 6 ? 'text-blue-400' : 'text-gray-400'}`}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const isPast = day < today.getDate();
          const isBooked = BOOKED.includes(day);
          const isSelected = selectedDate === day;
          const isToday = day === today.getDate();
          return (
            <button
              key={i}
              onClick={() => !isPast && !isBooked && onSelect(day)}
              disabled={isPast || isBooked}
              className={`aspect-square rounded-lg text-sm font-medium flex items-center justify-center transition-all relative
                ${isSelected ? 'bg-sky text-white shadow-md' : ''}
                ${isToday && !isSelected ? 'border-2 border-sky text-sky' : ''}
                ${isBooked ? 'bg-red-50 text-red-300 cursor-not-allowed line-through' : ''}
                ${isPast ? 'text-gray-200 cursor-not-allowed' : ''}
                ${!isPast && !isBooked && !isSelected ? 'hover:bg-sky/10 hover:text-sky text-gray-700' : ''}
              `}
            >
              {day}
              {isBooked && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[6px] text-red-300">満</span>}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sky/20 border border-sky inline-block" /> 選択中</div>
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-50 inline-block" /> 満員</div>
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-100 inline-block" /> 空き</div>
      </div>
    </div>
  );
}

export default function RentalPage() {
  const [selectedFacility, setSelectedFacility] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const [step, setStep] = useState<'facility' | 'calendar' | 'time' | 'confirm'>('facility');

  const facility = facilities.find(f => f.id === selectedFacility);

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const bookedSlots = ['10:00', '11:00', '15:00'];

  const handleBook = () => {
    setShowBookingModal(false);
    setShowNotice(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-accent mb-4">02 / そらかぜBase貸出</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            旧小学校の空間を、<br />
            <span className="text-accent">あなたのフィールドに</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed mb-8">
            体育館・教室・グラウンドなど多彩なスペースを時間単位でレンタル。イベント・研修・撮影・スポーツ利用など幅広い用途に対応します。
          </p>
          <button
            onClick={() => { setStep('facility'); setShowBookingModal(true); }}
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-accent/80 transition-all"
          >
            空き状況を確認・予約する →
          </button>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Facilities</div>
            <h2 className="text-4xl font-serif font-bold text-navy">施設・設備一覧</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f) => (
              <div key={f.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all group">
                <div className="h-40 bg-gradient-to-br from-teal-900 to-navy flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-serif font-bold text-navy">{f.name}</h3>
                    <span className="text-sm font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">{f.price}</span>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-400 mb-3">
                    <span>👥 {f.capacity}</span>
                    <span>📐 {f.area}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {f.tags.map(t => (
                      <span key={t} className="text-xs bg-gray-50 text-gray-400 px-2 py-0.5 rounded border border-gray-100">{t}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => { setSelectedFacility(f.id); setStep('calendar'); setShowBookingModal(true); }}
                    className="w-full py-2.5 bg-sky/10 text-sky rounded-lg text-sm font-semibold hover:bg-sky hover:text-white transition-all"
                  >
                    この施設を予約する
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price Table */}
      <section className="bg-off-white py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-bold tracking-widest uppercase text-sky mb-3">Pricing</div>
            <h2 className="text-4xl font-serif font-bold text-navy">料金表</h2>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="text-left px-6 py-4 font-semibold">施設名</th>
                  <th className="text-center px-4 py-4 font-semibold">定員</th>
                  <th className="text-center px-4 py-4 font-semibold">面積</th>
                  <th className="text-right px-6 py-4 font-semibold">時間料金</th>
                  <th className="text-right px-6 py-4 font-semibold">半日（4h）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {facilities.map((f) => (
                  <tr key={f.id} className="hover:bg-sky/3 transition-colors">
                    <td className="px-6 py-4 font-medium text-navy">{f.icon} {f.name}</td>
                    <td className="text-center px-4 py-4 text-gray-500">{f.capacity}</td>
                    <td className="text-center px-4 py-4 text-gray-500">{f.area}</td>
                    <td className="text-right px-6 py-4 font-semibold text-navy">{f.price}</td>
                    <td className="text-right px-6 py-4 text-gray-500">
                      {f.price.replace('/時間', '').replace('¥', '¥').split('¥')[1]
                        ? `¥${(parseInt(f.price.replace(/[^0-9]/g, '')) * 4).toLocaleString()}`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-xs mt-4">※ 消費税別。複数施設・長期利用は割引あり。詳細はお問い合わせください。</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 px-8 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">まずは見学から</h2>
          <p className="text-white/60 text-sm mb-8">施設の見学・詳細のご相談はお気軽にどうぞ。</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => { setStep('facility'); setShowBookingModal(true); }}
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-accent/80 transition-all">
              空き状況を確認・予約 →
            </button>
            <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-white/8 transition-all">
              見学・相談を申し込む
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center px-4 py-8 overflow-y-auto" onClick={() => setShowBookingModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl my-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {['facility', 'calendar', 'time', 'confirm'].map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold transition-all ${
                      (['facility', 'calendar', 'time', 'confirm'].indexOf(step) >= i) ? 'bg-sky text-white' : 'bg-gray-100 text-gray-400'
                    }`}>{i + 1}</div>
                    {i < 3 && <div className="w-6 h-px bg-gray-200" />}
                  </div>
                ))}
              </div>
              <button onClick={() => setShowBookingModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>

            <div className="p-6">
              {/* Step 1: 施設選択 */}
              {step === 'facility' && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-5">施設を選択してください</h3>
                  <div className="space-y-3">
                    {facilities.map(f => (
                      <button key={f.id} onClick={() => { setSelectedFacility(f.id); setStep('calendar'); }}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${selectedFacility === f.id ? 'border-sky bg-sky/5' : 'border-gray-100 hover:border-sky/40'}`}>
                        <span className="text-3xl">{f.icon}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-navy text-sm">{f.name}</div>
                          <div className="text-xs text-gray-400">{f.capacity} / {f.area}</div>
                        </div>
                        <span className="text-sm font-bold text-accent">{f.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: 日程選択 */}
              {step === 'calendar' && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-1">日程を選択してください</h3>
                  {facility && <p className="text-sm text-gray-400 mb-5">対象施設: {facility.icon} {facility.name}</p>}
                  <Calendar selectedDate={selectedDate} onSelect={d => { setSelectedDate(d); }} />
                  <div className="flex gap-3 mt-5">
                    <button onClick={() => setStep('facility')} className="flex-1 py-3 border border-gray-200 text-gray-500 rounded-xl text-sm hover:border-gray-300 transition-all">← 戻る</button>
                    <button onClick={() => selectedDate && setStep('time')} disabled={!selectedDate}
                      className="flex-1 py-3 bg-sky text-white rounded-xl text-sm font-semibold hover:bg-sky/80 transition-all disabled:opacity-40">
                      時間を選ぶ →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: 時間選択 */}
              {step === 'time' && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-1">時間帯を選択してください</h3>
                  <p className="text-sm text-gray-400 mb-5">
                    {facility?.icon} {facility?.name} ／ 5月{selectedDate}日
                  </p>
                  <div className="grid grid-cols-5 gap-2 mb-5">
                    {timeSlots.map(t => {
                      const isBooked = bookedSlots.includes(t);
                      const isSelected = selectedTime === t;
                      return (
                        <button key={t} onClick={() => !isBooked && setSelectedTime(t)} disabled={isBooked}
                          className={`py-3 rounded-xl text-sm font-medium transition-all ${
                            isSelected ? 'bg-sky text-white shadow-md' :
                            isBooked ? 'bg-gray-50 text-gray-200 cursor-not-allowed' :
                            'border border-gray-100 text-gray-600 hover:border-sky hover:text-sky'
                          }`}>
                          {t}
                        </button>
                      );
                    })}
                  </div>
                  <div className="bg-sky/5 border border-sky/20 rounded-xl p-4 mb-5 text-sm text-gray-600">
                    <p className="font-semibold text-navy mb-1">料金の目安</p>
                    <p>{facility?.price}（1時間あたり）</p>
                    <p className="text-xs text-gray-400 mt-1">※ 利用時間数 × 時間料金で計算されます</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep('calendar')} className="flex-1 py-3 border border-gray-200 text-gray-500 rounded-xl text-sm hover:border-gray-300 transition-all">← 戻る</button>
                    <button onClick={() => selectedTime && setStep('confirm')} disabled={!selectedTime}
                      className="flex-1 py-3 bg-sky text-white rounded-xl text-sm font-semibold hover:bg-sky/80 transition-all disabled:opacity-40">
                      内容を確認 →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: 確認 */}
              {step === 'confirm' && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-5">予約内容の確認</h3>
                  <div className="bg-gray-50 rounded-xl p-5 space-y-3 mb-5 text-sm">
                    <div className="flex justify-between"><span className="text-gray-400">施設</span><span className="font-semibold text-navy">{facility?.icon} {facility?.name}</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">日程</span><span className="font-semibold text-navy">2026年5月{selectedDate}日（木）</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">開始時間</span><span className="font-semibold text-navy">{selectedTime}</span></div>
                    <div className="flex justify-between"><span className="text-gray-400">料金（1時間）</span><span className="font-semibold text-accent">{facility?.price}</span></div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 text-sm text-amber-700">
                    ⚠️ 決済は次のステップで行います。キャンセルポリシー：3日前まで無料、以降50%の手数料が発生します。
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep('time')} className="flex-1 py-3 border border-gray-200 text-gray-500 rounded-xl text-sm hover:border-gray-300 transition-all">← 戻る</button>
                    <button onClick={handleBook}
                      className="flex-1 py-3 bg-sky text-white rounded-xl text-sm font-semibold hover:bg-sky/80 transition-all">
                      決済へ進む →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Coming Soon Notice */}
      {showNotice && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={() => setShowNotice(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-sky/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-navy font-serif font-bold text-xl mb-2">オンライン決済 準備中</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              現在オンライン決済機能を準備中です。<br />
              お電話またはメールにてご予約ください。<br />
              <span className="font-semibold text-navy mt-2 block">📞 0287-XX-XXXX</span>
            </p>
            <button onClick={() => { setShowNotice(false); setShowBookingModal(false); }}
              className="w-full py-3 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all">
              閉じる
            </button>
          </div>
        </div>
      )}
    </>
  );
}
