'use client';

import Link from 'next/link';
import { useState } from 'react';

const mockCartItems = [
  { id: 'drone-mini', name: 'DJI Mini 4 Pro', category: 'ドローン機体', price: 129800, qty: 1, icon: '🚁' },
  { id: 'shioya-rice', name: '塩谷産コシヒカリ 5kg', category: '農産品', price: 3500, qty: 2, icon: '🍚' },
  { id: 'course-basic', name: 'ドローン基礎コース（オンライン）', category: 'オンライン講座', price: 29800, qty: 1, icon: '📱' },
];

export default function CartPage() {
  const [items, setItems] = useState(mockCartItems);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 10000 ? 0 : 800;
  const discount = couponApplied ? Math.floor(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;

  const updateQty = (id: string, delta: number) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
  const applyCoupon = () => {
    if (coupon === 'SORAKAZE10') setCouponApplied(true);
  };

  return (
    <>
      <div className="bg-off-white min-h-screen pt-[70px]">
        <div className="max-w-6xl mx-auto px-8 py-16">
          <div className="mb-8">
            <Link href="/shop" className="text-sm text-sky hover:underline">← ショップに戻る</Link>
            <h1 className="text-4xl font-serif font-bold text-navy mt-4">ショッピングカート</h1>
            <p className="text-gray-400 text-sm mt-1">{items.length}点の商品</p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-6">🛒</div>
              <p className="text-gray-400 text-lg mb-6">カートは空です</p>
              <Link href="/shop" className="inline-flex items-center gap-2 bg-sky text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-sky/80 transition-all">
                ショップへ →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl p-5 border border-gray-100 flex gap-5">
                    <div className="w-20 h-20 bg-gradient-to-br from-navy to-navy-light rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-purple-400 font-semibold mb-0.5">{item.category}</div>
                      <h3 className="text-sm font-bold text-navy mb-2 line-clamp-2">{item.name}</h3>
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.id, -1)}
                            className="w-7 h-7 rounded-lg border border-gray-200 text-gray-500 flex items-center justify-center hover:border-sky hover:text-sky transition-all text-sm">−</button>
                          <span className="text-sm font-semibold w-8 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)}
                            className="w-7 h-7 rounded-lg border border-gray-200 text-gray-500 flex items-center justify-center hover:border-sky hover:text-sky transition-all text-sm">＋</button>
                        </div>
                        <span className="font-bold text-navy">¥{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 self-start mt-1">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}

                {/* Coupon */}
                <div className="bg-white rounded-2xl p-5 border border-gray-100">
                  <h3 className="text-sm font-semibold text-navy mb-3">クーポンコード</h3>
                  <div className="flex gap-3">
                    <input
                      value={coupon}
                      onChange={e => setCoupon(e.target.value.toUpperCase())}
                      placeholder="例：SORAKAZE10"
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky transition-all"
                    />
                    <button onClick={applyCoupon}
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${couponApplied ? 'bg-accent text-white' : 'bg-sky text-white hover:bg-sky/80'}`}>
                      {couponApplied ? '✓ 適用済み' : '適用'}
                    </button>
                  </div>
                  {couponApplied && <p className="text-accent text-xs mt-2">✓ 10%オフクーポンが適用されました</p>}
                </div>
              </div>

              {/* Summary */}
              <div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-24">
                  <h3 className="text-lg font-serif font-bold text-navy mb-5">注文サマリー</h3>
                  <div className="space-y-3 text-sm mb-5">
                    <div className="flex justify-between">
                      <span className="text-gray-400">小計</span>
                      <span className="font-medium text-navy">¥{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">送料</span>
                      <span className={`font-medium ${shipping === 0 ? 'text-accent' : 'text-navy'}`}>
                        {shipping === 0 ? '無料' : `¥${shipping.toLocaleString()}`}
                      </span>
                    </div>
                    {couponApplied && (
                      <div className="flex justify-between text-accent">
                        <span>クーポン割引</span>
                        <span>−¥{discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-3 flex justify-between text-base font-bold">
                      <span className="text-navy">合計（税込）</span>
                      <span className="text-navy text-xl">¥{total.toLocaleString()}</span>
                    </div>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-gray-400 mb-4">※ ¥10,000以上で送料無料</p>
                  )}
                  <Link href="/checkout"
                    className="block w-full py-4 bg-navy text-white text-center rounded-xl font-bold text-sm hover:bg-navy-light transition-all">
                    レジへ進む →
                  </Link>
                  <Link href="/shop" className="block text-center text-xs text-sky mt-3 hover:underline">
                    ← ショッピングを続ける
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
