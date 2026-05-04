'use client';

import Link from 'next/link';
import { useState } from 'react';

const events = [
  { id: 'balloon', icon: '🎈', category: '熱気球', title: '熱気球フライト体験', date: '2026年6月14日（日）', time: '06:00〜09:00', place: 'そらかぜBaseグラウンド', price: 12000, capacity: 20, remaining: 7, desc: '早朝の澄んだ空気の中、那須高原を一望する熱気球フライト体験。パイロット同乗で安全に空の旅をお楽しみください。', includes: ['搭乗料', '保険料', '記念撮影', '軽食'], tags: ['初心者OK', '子ども可（身長130cm以上）', '雨天中止'] },
  { id: 'drone-basic', icon: '🚁', category: 'ドローン', title: 'ドローン操縦体験教室（基礎）', date: '2026年6月21日（土）', time: '10:00〜16:00', place: 'そらかぜBase体育館・グラウンド', price: 8000, capacity: 12, remaining: 3, desc: 'ドローンの仕組みから操縦の基礎まで丁寧に指導。国家資格（一等・二等）取得を検討中の方にも最適な入門コース。', includes: ['教材費', '機体使用料', '修了証', '昼食'], tags: ['初心者向け', '資格取得準備', '定員12名'] },
  { id: 'drone-photo', icon: '📸', category: 'ドローン', title: 'ドローン空撮ワークショップ', date: '2026年7月5日（土）', time: '09:00〜15:00', place: 'そらかぜBase・周辺エリア', price: 15000, capacity: 8, remaining: 5, desc: '映像作家によるドローン空撮の実践ワークショップ。塩谷町の絶景を撮影しながらプロの技術を習得。', includes: ['機材費', '映像データ', '講師料'], tags: ['中級者向け', '映像制作', 'ポートフォリオ向け'] },
  { id: 'smart-agri', icon: '🌾', category: 'スマート農業', title: 'スマート農業体験ツアー', date: '2026年7月19日（日）', time: '09:00〜14:00', place: '塩谷町内農地', price: 5000, capacity: 15, remaining: 12, desc: 'ドローンによる農薬散布・センサーによる生育管理・クラウドシステムの実演見学。農業DXの最前線を体感。', includes: ['移動費', '弁当', '体験保険'], tags: ['農業関係者優遇', '見学歓迎', '全年齢'] },
  { id: 'balloon-night', icon: '🌙', category: '熱気球', title: '夜の熱気球ナイトグロー', date: '2026年8月2日（土）', time: '19:00〜21:00', place: 'そらかぜBaseグラウンド', price: 3000, capacity: 100, remaining: 34, desc: '夜空に浮かぶ熱気球のライトアップイベント。バーナーの炎が気球を幻想的に照らすナイトグロー体験。フォトスポット多数。', includes: ['入場料', '飲物1杯'], tags: ['ファミリー向け', '雨天中止', '写真撮影歓迎'] },
  { id: 'corporate', icon: '🏢', category: '法人向け', title: '法人向けチームビルディング', date: '随時受付中', time: '要相談', place: 'そらかぜBase各施設', price: 0, capacity: 50, remaining: 50, desc: 'ドローン操縦・熱気球・農業体験など複数プログラムを組み合わせた法人向けチームビルディング。オリジナルプログラムも対応。', includes: ['プランニング費用', '会場費', '機材費'], tags: ['法人向け', 'カスタマイズ可', '10名〜'] },
];

function EntryModal({ event, onClose, onSubmit }: { event: typeof events[0]; onClose: () => void; onSubmit: () => void }) {
  const [step, setStep] = useState<'info' | 'confirm'>('info');
  const [form, setForm] = useState({ name: '', email: '', phone: '', num: '1', message: '' });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center px-4 py-8 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg my-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-serif font-bold text-navy text-lg">{event.icon} 申込フォーム</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <div className="p-6">
          {/* Event Summary */}
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 text-sm">
            <p className="font-bold text-navy mb-1">{event.title}</p>
            <p className="text-gray-500">{event.date} {event.time !== '要相談' ? event.time : ''}</p>
            {event.price > 0 && <p className="text-orange-600 font-bold mt-1">¥{event.price.toLocaleString()}/人</p>}
            {event.price === 0 && <p className="text-gray-500 mt-1">料金：お見積もり</p>}
          </div>

          {step === 'info' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-sm mb-1.5">お名前 <span className="text-red-400">*</span></label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="山田 太郎" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <div>
                  <label className="block text-gray-600 text-sm mb-1.5">参加人数</label>
                  <select value={form.num} onChange={e => setForm(p => ({ ...p, num: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky">
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}名</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-600 text-sm mb-1.5">メールアドレス <span className="text-red-400">*</span></label>
                <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="example@email.com" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
              </div>
              <div>
                <label className="block text-gray-600 text-sm mb-1.5">電話番号</label>
                <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="090-0000-0000" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
              </div>
              <div>
                <label className="block text-gray-600 text-sm mb-1.5">ご要望・質問（任意）</label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  rows={3} placeholder="アレルギー・障がい等の配慮事項があればご記入ください"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all resize-none" />
              </div>
              <button onClick={() => setStep('confirm')}
                className="w-full py-3 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all">
                確認画面へ →
              </button>
            </div>
          )}

          {step === 'confirm' && (
            <div>
              <div className="space-y-3 mb-5 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-400">お名前</span><span className="font-medium">{form.name}</span></div>
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-400">メール</span><span className="font-medium">{form.email}</span></div>
                <div className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-400">参加人数</span><span className="font-medium">{form.num}名</span></div>
                {event.price > 0 && (
                  <div className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-400">合計金額</span>
                    <span className="font-bold text-accent">¥{(event.price * parseInt(form.num)).toLocaleString()}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep('info')} className="flex-1 py-3 border border-gray-200 text-gray-500 rounded-xl text-sm hover:border-gray-300 transition-all">← 戻る</button>
                <button onClick={onSubmit} className="flex-1 py-3 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-400 transition-all">
                  申込・決済へ進む →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [showNotice, setShowNotice] = useState(false);
  const [filter, setFilter] = useState('すべて');

  const categories = ['すべて', '熱気球', 'ドローン', 'スマート農業', '法人向け'];
  const filtered = filter === 'すべて' ? events : events.filter(e => e.category === filter);

  const handleSubmit = () => {
    setSelectedEvent(null);
    setShowNotice(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-orange-300 mb-4">03 / イベント業</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            空と大地が舞台の、<br />
            <span className="text-orange-300">非日常体験</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            熱気球フライト・ドローン教室・スマート農業体験など、そらかぜBaseならではのアクティビティ。個人・ファミリー・法人向けに多彩なプログラムをご用意しています。
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky mb-2">Upcoming Events</div>
              <h2 className="text-4xl font-serif font-bold text-navy">イベント一覧</h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button key={c} onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === c ? 'bg-sky text-white' : 'border border-gray-200 text-gray-500 hover:border-sky hover:text-sky'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(ev => (
              <div key={ev.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="h-44 bg-gradient-to-br from-orange-900 to-navy flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform duration-300">{ev.icon}</span>
                  <span className="absolute top-3 left-3 text-xs bg-orange-500 text-white px-2.5 py-0.5 rounded-full font-semibold">{ev.category}</span>
                  <span className={`absolute top-3 right-3 text-xs px-2.5 py-0.5 rounded-full font-semibold ${ev.remaining <= 5 ? 'bg-red-500 text-white' : 'bg-white/20 text-white'}`}>
                    {ev.price === 0 ? '要相談' : ev.remaining <= 5 ? `残り${ev.remaining}名` : `残${ev.remaining}名`}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-serif font-bold text-navy mb-2 leading-snug">{ev.title}</h3>
                  <div className="space-y-1 mb-3 text-xs text-gray-400">
                    <p>📅 {ev.date}</p>
                    <p>🕐 {ev.time}</p>
                    <p>📍 {ev.place}</p>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2">{ev.desc}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {ev.tags.map(t => <span key={t} className="text-xs bg-gray-50 text-gray-400 px-2 py-0.5 rounded border border-gray-100">{t}</span>)}
                  </div>
                  <div className="flex items-center justify-between">
                    {ev.price > 0 ? (
                      <span className="text-lg font-bold text-navy">¥{ev.price.toLocaleString()}<span className="text-xs font-normal text-gray-400">/人</span></span>
                    ) : (
                      <span className="text-sm font-bold text-gray-400">要お見積もり</span>
                    )}
                    <button onClick={() => setSelectedEvent(ev)}
                      className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg font-semibold hover:bg-orange-400 transition-all">
                      申込む
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate CTA */}
      <section className="bg-navy py-20 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <div className="text-xs text-sky font-bold tracking-widest uppercase mb-3">Corporate</div>
            <h2 className="text-3xl font-serif font-bold text-white mb-4">法人・団体のお客様へ</h2>
            <p className="text-white/60 leading-relaxed text-sm">
              チームビルディング・社員研修・商品撮影など、法人向けオリジナルプログラムをご提案します。
              複数イベントの組み合わせや、貸切り対応も承ります。まずはお気軽にご相談ください。
            </p>
          </div>
          <Link href="/contact" className="flex-shrink-0 inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-orange-400 transition-all">
            法人向け相談を申込む →
          </Link>
        </div>
      </section>

      {/* Entry Modal */}
      {selectedEvent && (
        <EntryModal event={selectedEvent} onClose={() => setSelectedEvent(null)} onSubmit={handleSubmit} />
      )}

      {/* Coming Soon */}
      {showNotice && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={() => setShowNotice(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-navy font-serif font-bold text-xl mb-2">オンライン決済 準備中</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              申込内容を受け付けました。<br />担当者よりご連絡差し上げます。<br />
              <span className="font-semibold text-navy block mt-2">📧 info@sorakazebase.jp</span>
            </p>
            <button onClick={() => setShowNotice(false)} className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold text-sm hover:bg-orange-400 transition-all">
              閉じる
            </button>
          </div>
        </div>
      )}
    </>
  );
}
