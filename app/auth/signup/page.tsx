'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [showNotice, setShowNotice] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', agree: false });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowNotice(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-navy-mid to-navy-light flex items-center justify-center px-4 pt-[70px] pb-12">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky to-accent flex items-center justify-center">
              <span className="text-white text-sm font-bold leading-tight">そら<br />かぜ</span>
            </div>
            <span className="text-white text-2xl font-serif font-bold">そらかぜBase</span>
          </Link>
          <p className="text-white/50 text-sm mt-3">新規会員登録</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                s <= step ? 'bg-sky text-white' : 'bg-white/10 text-white/30'
              }`}>{s}</div>
              {s < 3 && <div className={`w-8 h-px ${s < step ? 'bg-sky' : 'bg-white/15'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">

          {step === 1 && (
            <div>
              <h2 className="text-white font-serif font-bold text-xl mb-6">基本情報の入力</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 text-sm mb-1.5">お名前</label>
                  <input name="name" value={form.name} onChange={handleChange}
                    placeholder="山田 太郎" className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-1.5">メールアドレス</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="example@email.com" className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <button onClick={() => setStep(2)}
                  className="w-full py-3.5 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all mt-2">
                  次へ →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-white font-serif font-bold text-xl mb-6">パスワードの設定</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 text-sm mb-1.5">パスワード</label>
                  <input name="password" type="password" value={form.password} onChange={handleChange}
                    placeholder="8文字以上" className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-1.5">パスワード（確認）</label>
                  <input name="confirm" type="password" value={form.confirm} onChange={handleChange}
                    placeholder="同じパスワードを入力" className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-sky transition-all" />
                </div>
                <div className="text-xs text-white/40 space-y-1 p-3 bg-white/5 rounded-lg">
                  <p>✓ 8文字以上</p>
                  <p>✓ 大文字・小文字・数字を含む</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-3.5 border border-white/20 text-white/70 rounded-xl font-semibold text-sm hover:border-white/40 transition-all">
                    ← 戻る
                  </button>
                  <button onClick={() => setStep(3)} className="flex-1 py-3.5 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all">
                    次へ →
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-white font-serif font-bold text-xl mb-6">規約への同意</h2>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-xl p-4 text-white/50 text-xs leading-relaxed h-32 overflow-y-auto">
                  <p className="font-semibold text-white/70 mb-2">利用規約（抜粋）</p>
                  <p>そらかぜBaseの会員サービスをご利用いただく際は、本規約に同意いただく必要があります。会員は施設予約・イベント申込・ECショップの利用が可能になります。不正利用・規約違反が確認された場合はアカウントを停止することがあります...</p>
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-sky" />
                  <span className="text-white/70 text-sm leading-relaxed">
                    <Link href="/terms" className="text-sky hover:underline">利用規約</Link>と
                    <Link href="/privacy" className="text-sky hover:underline">プライバシーポリシー</Link>に同意します
                  </span>
                </label>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-3.5 border border-white/20 text-white/70 rounded-xl font-semibold text-sm hover:border-white/40 transition-all">
                    ← 戻る
                  </button>
                  <button type="submit"
                    className="flex-1 py-3.5 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all disabled:opacity-40"
                    disabled={!form.agree}>
                    登録する
                  </button>
                </div>
              </div>
            </form>
          )}

          <p className="text-center text-white/40 text-sm mt-6">
            すでにアカウントをお持ちの方は{' '}
            <Link href="/auth/login" className="text-sky hover:text-sky/80">ログイン</Link>
          </p>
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
            <h3 className="text-navy font-serif font-bold text-xl mb-2">準備中</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              会員登録機能は現在準備中です。<br />
              サービス開始時にご案内いたします。
            </p>
            <Link href="/" className="block w-full py-3 bg-sky text-white rounded-xl font-semibold text-sm hover:bg-sky/80 transition-all">
              トップへ戻る
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
