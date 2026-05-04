'use client';

import Link from 'next/link';
import { useState } from 'react';

type PayMethod = 'card' | 'paypay' | 'konbini' | 'amazon' | 'bank';

const konbiniOptions = [
  { id: 'seven', name: 'セブン-イレブン', icon: '🏪' },
  { id: 'lawson', name: 'ローソン', icon: '🏬' },
  { id: 'familymart', name: 'ファミリーマート', icon: '🏪' },
  { id: 'ministop', name: 'ミニストップ', icon: '🏬' },
  { id: 'seicomart', name: 'セイコーマート', icon: '🏪' },
];

function CardInput() {
  const [num, setNum] = useState('');
  const [exp, setExp] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [flip, setFlip] = useState(false);

  const formatCard = (v: string) => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  const formatExp = (v: string) => {
    const digits = v.replace(/\D/g, '');
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2, 4);
    return digits;
  };

  const brand = num.startsWith('4') ? 'Visa' : num.startsWith('5') ? 'Mastercard' : num.startsWith('35') ? 'JCB' : num.startsWith('3') ? 'AMEX' : null;
  const brandColor = brand === 'Visa' ? 'text-blue-400' : brand === 'Mastercard' ? 'text-red-400' : brand === 'JCB' ? 'text-green-400' : 'text-gray-300';

  return (
    <div className="space-y-4">
      {/* Card Preview */}
      <div className={`relative h-48 rounded-2xl overflow-hidden transition-all duration-500 ${flip ? 'rotate-y-180' : ''}`}
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}>
        <div className={`absolute inset-0 bg-gradient-to-br from-navy via-blue-800 to-navy-light rounded-2xl p-6 flex flex-col justify-between transition-all duration-500 ${flip ? 'opacity-0' : 'opacity-100'}`}>
          <div className="flex justify-between items-start">
            <div className="w-10 h-7 rounded bg-yellow-300/80 flex items-center justify-center">
              <div className="w-6 h-4 rounded border-2 border-yellow-500/50" />
            </div>
            <span className={`font-bold text-sm tracking-wider ${brandColor}`}>{brand || 'CARD'}</span>
          </div>
          <div>
            <p className="text-white font-mono text-lg tracking-widest mb-2">
              {num || '•••• •••• •••• ••••'}
            </p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-white/40 text-xs mb-0.5">CARD HOLDER</p>
                <p className="text-white text-sm font-semibold tracking-wider">{name || 'YOUR NAME'}</p>
              </div>
              <div>
                <p className="text-white/40 text-xs mb-0.5">EXPIRES</p>
                <p className="text-white text-sm">{exp || 'MM/YY'}</p>
              </div>
            </div>
          </div>
        </div>
        {flip && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl">
            <div className="w-full h-10 bg-black mt-8" />
            <div className="px-6 mt-4 flex justify-end items-center gap-3">
              <div className="flex-1 h-8 bg-white/10 rounded" />
              <div className="bg-white px-4 py-2 rounded text-gray-700 font-mono font-bold text-sm">{cvv || '•••'}</div>
            </div>
          </div>
        )}
      </div>

      {/* Card Number */}
      <div>
        <label className="text-sm text-gray-600 mb-1.5 block">カード番号</label>
        <div className="relative">
          <input value={num} onChange={e => setNum(formatCard(e.target.value))}
            placeholder="1234 5678 9012 3456" maxLength={19}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-sky transition-all pr-24" />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 text-xs">
            {['Visa', 'MC', 'JCB', 'AMEX'].map(b => (
              <span key={b} className={`px-1.5 py-0.5 rounded text-xs border ${brand === b || (b === 'MC' && brand === 'Mastercard') ? 'border-sky text-sky bg-sky/5' : 'border-gray-200 text-gray-300'}`}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-600 mb-1.5 block">有効期限</label>
          <input value={exp} onChange={e => setExp(formatExp(e.target.value))}
            placeholder="MM/YY" maxLength={5}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky transition-all" />
        </div>
        <div>
          <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-2">
            セキュリティコード（CVV）
            <button onMouseEnter={() => setFlip(true)} onMouseLeave={() => setFlip(false)}
              className="text-gray-300 hover:text-sky transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </label>
          <input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="•••" maxLength={4} onFocus={() => setFlip(true)} onBlur={() => setFlip(false)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky transition-all" />
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-600 mb-1.5 block">カード名義人（半角英字）</label>
        <input value={name} onChange={e => setName(e.target.value.toUpperCase())}
          placeholder="TARO YAMADA"
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky transition-all" />
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const [payMethod, setPayMethod] = useState<PayMethod>('card');
  const [selectedKonbini, setSelectedKonbini] = useState('');
  const [step, setStep] = useState<'payment' | 'processing' | 'done'>('payment');
  const [showNotice, setShowNotice] = useState(false);
  const [address, setAddress] = useState({ zip: '', pref: '', city: '', street: '', name: '' });

  const total = 163100;

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('done');
      setShowNotice(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-[70px]">
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/shop" className="hover:text-sky">ショップ</Link>
          <span>›</span>
          <Link href="/cart" className="hover:text-sky">カート</Link>
          <span>›</span>
          <span className="text-navy font-semibold">チェックアウト</span>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {[{ label: 'カート', done: true }, { label: 'お届け先', done: true }, { label: '決済', active: true }, { label: '完了', done: false }].map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 ${s.active ? 'text-sky' : s.done ? 'text-accent' : 'text-gray-300'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s.active ? 'bg-sky text-white' : s.done ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'}`}>
                  {s.done ? '✓' : i + 1}
                </div>
                <span className="text-sm font-medium hidden md:block">{s.label}</span>
              </div>
              {i < 3 && <div className="w-10 h-px bg-gray-200 hidden md:block" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Payment Form */}
          <div className="lg:col-span-3 space-y-6">

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="text-lg font-serif font-bold text-navy mb-5">お届け先</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">郵便番号</label>
                    <input value={address.zip} onChange={e => setAddress(p => ({ ...p, zip: e.target.value }))}
                      placeholder="321-0000" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">都道府県</label>
                    <input value={address.pref} onChange={e => setAddress(p => ({ ...p, pref: e.target.value }))}
                      placeholder="栃木県" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">市区町村・番地</label>
                  <input value={address.city} onChange={e => setAddress(p => ({ ...p, city: e.target.value }))}
                    placeholder="塩谷郡塩谷町大字船生1234" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">お名前</label>
                  <input value={address.name} onChange={e => setAddress(p => ({ ...p, name: e.target.value }))}
                    placeholder="山田 太郎" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h3 className="text-lg font-serif font-bold text-navy mb-5">お支払い方法</h3>

              <div className="space-y-3 mb-6">
                {[
                  { id: 'card', label: 'クレジットカード', sub: 'Visa / Mastercard / JCB / AMEX / Diners', icon: '💳', badge: 'Stripe' },
                  { id: 'paypay', label: 'PayPay / d払い / auPAY', sub: 'スマホ決済でかんたんお支払い', icon: '📱', badge: 'KOMOJU' },
                  { id: 'konbini', label: 'コンビニ決済', sub: '番号発行後、最寄りのコンビニでお支払い', icon: '🏪', badge: 'KOMOJU' },
                  { id: 'amazon', label: 'Amazon Pay', sub: 'Amazonアカウントでそのまま決済', icon: '📦', badge: 'Amazon' },
                  { id: 'bank', label: '銀行振込 / Pay-easy', sub: '振込先をメールでご案内します', icon: '🏦', badge: 'KOMOJU' },
                ].map(m => (
                  <label key={m.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${payMethod === m.id ? 'border-sky bg-sky/5' : 'border-gray-100 hover:border-gray-200'}`}>
                    <input type="radio" name="pay" value={m.id} checked={payMethod === m.id}
                      onChange={() => setPayMethod(m.id as PayMethod)} className="accent-sky" />
                    <span className="text-2xl">{m.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-navy text-sm">{m.label}</span>
                        <span className="text-xs bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">{m.badge}</span>
                      </div>
                      <span className="text-xs text-gray-400">{m.sub}</span>
                    </div>
                  </label>
                ))}
              </div>

              {/* Payment Detail */}
              {payMethod === 'card' && <CardInput />}

              {payMethod === 'paypay' && (
                <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center">
                  <div className="w-20 h-20 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-3xl font-black">Pay</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">「次へ」ボタンを押すとPayPayアプリが起動します。<br />アプリで承認後、決済が完了します。</p>
                  <div className="flex gap-3 justify-center text-xs text-gray-400">
                    <span className="border border-gray-200 px-2 py-1 rounded">PayPay</span>
                    <span className="border border-gray-200 px-2 py-1 rounded">d払い</span>
                    <span className="border border-gray-200 px-2 py-1 rounded">au PAY</span>
                    <span className="border border-gray-200 px-2 py-1 rounded">メルペイ</span>
                    <span className="border border-gray-200 px-2 py-1 rounded">楽天ペイ</span>
                  </div>
                </div>
              )}

              {payMethod === 'konbini' && (
                <div>
                  <p className="text-sm text-gray-600 mb-4">ご利用のコンビニを選択してください：</p>
                  <div className="grid grid-cols-2 gap-3">
                    {konbiniOptions.map(k => (
                      <label key={k.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedKonbini === k.id ? 'border-sky bg-sky/5' : 'border-gray-100 hover:border-gray-200'}`}>
                        <input type="radio" name="konbini" value={k.id} checked={selectedKonbini === k.id}
                          onChange={() => setSelectedKonbini(k.id)} className="accent-sky" />
                        <span className="text-xl">{k.icon}</span>
                        <span className="text-sm font-medium text-navy">{k.name}</span>
                      </label>
                    ))}
                  </div>
                  {selectedKonbini && (
                    <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-600">
                      ✓ 決済後に払込番号をメールでお送りします。<br />期限は発行から3日間です。
                    </div>
                  )}
                </div>
              )}

              {payMethod === 'amazon' && (
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-3xl font-black text-gray-800">amazon</span>
                    <span className="text-amber-500 text-2xl font-black">pay</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-5">Amazonアカウントに登録済みのお支払い方法と住所を使って、すばやく安全にお支払いいただけます。</p>
                  <button onClick={() => setShowNotice(true)}
                    className="w-full py-3 bg-amber-400 text-gray-900 rounded-xl font-bold text-sm hover:bg-amber-300 transition-all flex items-center justify-center gap-2">
                    <span className="text-xl">📦</span>
                    Amazon Pay でログイン
                  </button>
                </div>
              )}

              {payMethod === 'bank' && (
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-sm text-gray-600">
                  <p className="font-semibold text-navy mb-3">振込先情報</p>
                  <div className="space-y-2">
                    <div className="flex gap-4"><span className="text-gray-400 w-20">銀行名</span><span className="font-medium">栃木銀行</span></div>
                    <div className="flex gap-4"><span className="text-gray-400 w-20">支店名</span><span className="font-medium">塩谷支店</span></div>
                    <div className="flex gap-4"><span className="text-gray-400 w-20">口座種別</span><span className="font-medium">普通</span></div>
                    <div className="flex gap-4"><span className="text-gray-400 w-20">口座番号</span><span className="font-medium font-mono">XXXXXXX</span></div>
                    <div className="flex gap-4"><span className="text-gray-400 w-20">名義</span><span className="font-medium">ソラカゼグループ（カ</span></div>
                  </div>
                  <p className="text-xs text-red-400 mt-3">※ ご注文から5営業日以内にお振込みください。</p>
                </div>
              )}
            </div>

            {/* Security */}
            <div className="flex items-center gap-3 text-xs text-gray-400 bg-white p-4 rounded-xl border border-gray-100">
              <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>SSL/TLS暗号化通信 / PCI DSS準拠 / 決済情報は当サイトに保存されません（Stripe / KOMOJU に委譲）</span>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-24">
              <h3 className="text-lg font-serif font-bold text-navy mb-5">注文内容</h3>
              <div className="space-y-3 text-sm mb-5">
                {[
                  { name: 'DJI Mini 4 Pro', qty: 1, price: 129800, icon: '🚁' },
                  { name: '塩谷産コシヒカリ 5kg', qty: 2, price: 3500, icon: '🍚' },
                  { name: 'ドローン基礎コース', qty: 1, price: 29800, icon: '📱' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-navy font-medium text-xs line-clamp-1">{item.name}</p>
                      <p className="text-gray-400 text-xs">× {item.qty}</p>
                    </div>
                    <span className="font-semibold text-navy">¥{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-400"><span>小計</span><span>¥162,300</span></div>
                <div className="flex justify-between text-accent"><span>送料</span><span>無料</span></div>
                <div className="flex justify-between text-navy font-bold text-base pt-1">
                  <span>合計</span><span>¥{total.toLocaleString()}</span>
                </div>
              </div>

              {step === 'processing' ? (
                <div className="mt-5 py-4 bg-sky/10 rounded-xl flex items-center justify-center gap-3 text-sky">
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span className="text-sm font-semibold">決済処理中...</span>
                </div>
              ) : (
                <button onClick={handlePay}
                  className="mt-5 w-full py-4 bg-navy text-white rounded-xl font-bold text-sm hover:bg-navy-light transition-all flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  ¥{total.toLocaleString()} を支払う
                </button>
              )}

              <p className="text-xs text-gray-400 text-center mt-3">
                「支払う」ボタン押下で<Link href="/terms" className="text-sky hover:underline">利用規約</Link>に同意したとみなします
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Notice */}
      {showNotice && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={() => setShowNotice(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-sky/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-navy font-serif font-bold text-xl mb-2">決済機能 準備中</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Stripe / KOMOJU との連携を準備中です。<br />
              決済機能はまもなく開始予定です。<br />
              <span className="font-semibold text-navy block mt-2">📧 shop@sorakazebase.jp</span>
            </p>
            <button onClick={() => { setShowNotice(false); }}
              className="w-full py-3 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all">
              閉じる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
