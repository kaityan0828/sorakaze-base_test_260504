'use client';

import Link from 'next/link';
import { useState } from 'react';

const products = [
  { id: 'drone-mini', name: 'DJI Mini 4 Pro', category: 'ドローン機体', price: 129800, originalPrice: 139800, stock: 5, rating: 4.8, reviews: 23, icon: '🚁', desc: '軽量249g、4K/60fps対応。初心者からプロまで使える最新エントリードローン。国家資格取得学習にも最適。', tags: ['人気No.1', '国内仕様', '初心者OK'] },
  { id: 'drone-pro', name: 'DJI Mavic 3 Pro', category: 'ドローン機体', price: 298000, originalPrice: null, stock: 3, rating: 4.9, reviews: 11, icon: '✈️', desc: 'ハッセルブランドトリプルカメラ搭載。映像制作・商業撮影のプロフェッショナル機。', tags: ['プロ向け', '三眼カメラ', '商用可'] },
  { id: 'agri-spray', name: 'DJI Agras T40 農業用', category: '農業ドローン', price: 1980000, originalPrice: null, stock: 2, rating: 4.7, reviews: 6, icon: '🌾', desc: '散布量40kg対応の農業用大型ドローン。農薬散布・播種に対応。補助金対象機種。', tags: ['農業用', '補助金対象', '要資格'] },
  { id: 'shioya-rice', name: '塩谷産コシヒカリ 5kg', category: '農産品', price: 3500, originalPrice: 3800, stock: 50, rating: 4.6, reviews: 87, icon: '🍚', desc: '那須連峰の清流で育った塩谷町産コシヒカリ。令和6年産新米。農薬・化学肥料を極力抑えた特別栽培米。', tags: ['特別栽培', '令和6年産', 'ギフト可'] },
  { id: 'honey', name: '塩谷百花はちみつ 300g', category: '農産品', price: 2800, originalPrice: null, stock: 30, rating: 4.9, reviews: 42, icon: '🍯', desc: '塩谷の山野に咲く野花から採れた非加熱天然はちみつ。糖度80度以上の濃厚な甘さ。', tags: ['非加熱', '天然', 'ギフト人気'] },
  { id: 'course-basic', name: 'ドローン基礎コース（オンライン）', category: 'オンライン講座', price: 29800, originalPrice: 39800, stock: 999, rating: 4.5, reviews: 34, icon: '📱', desc: '国家資格（二等）取得を目指すオンライン学習コース。動画100本以上。模擬試験付き。', tags: ['資格対応', '動画学習', '6ヶ月有効'] },
  { id: 'tshirt', name: 'そらかぜBaseオリジナルTシャツ', category: 'グッズ', price: 3800, originalPrice: null, stock: 20, rating: 4.3, reviews: 15, icon: '👕', desc: '旧小学校のモチーフをデザインしたオリジナルTシャツ。S/M/L/XL展開。全5色。', tags: ['オリジナル', '5色展開', 'ユニセックス'] },
  { id: 'set-drone-course', name: '【セット】Mini 4 Pro + 基礎コース', category: 'セット商品', price: 149800, originalPrice: 169600, stock: 5, rating: 4.9, reviews: 8, icon: '🎁', desc: 'DJI Mini 4 Proとドローン基礎コース（オンライン）がセットでお得！これ一つで始められる完全スターターセット。', tags: ['お得セット', '初心者向け', '限定数量'] },
];

export default function ShopPage() {
  const [filter, setFilter] = useState('すべて');
  const [cartCount, setCartCount] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [showNotice, setShowNotice] = useState(false);

  const categories = ['すべて', 'ドローン機体', '農業ドローン', '農産品', 'オンライン講座', 'グッズ', 'セット商品'];
  const filtered = filter === 'すべて' ? products : products.filter(p => p.category === filter);

  const addToCart = (id: string) => {
    setCartCount(c => c + 1);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-900 to-navy pt-[70px] pb-20 px-8">
        <div className="max-w-7xl mx-auto pt-16">
          <div className="text-xs font-bold tracking-widest uppercase text-purple-300 mb-4">04 / 物販業（EC）</div>
          <h1 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
            ドローン・農産品・<br />
            <span className="text-purple-300">そらかぜのすべてをお届け</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            DJIドローン正規取扱・塩谷産農産品・オンライン講座・オリジナルグッズを取り揃えたそらかぜグループのオフィシャルショップ。
          </p>
        </div>
      </section>

      {/* Cart Float */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <Link href="/cart" className="flex items-center gap-3 bg-navy text-white px-5 py-3.5 rounded-full shadow-xl hover:bg-navy-light transition-all">
            <span className="text-xl">🛒</span>
            <span className="font-semibold text-sm">{cartCount}点</span>
            <span className="text-white/60 text-xs">カートを見る →</span>
          </Link>
        </div>
      )}

      {/* Products */}
      <section className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky mb-2">Products</div>
              <h2 className="text-4xl font-serif font-bold text-navy">商品一覧</h2>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/cart" className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-600 hover:border-sky hover:text-sky transition-all">
                🛒 カート {cartCount > 0 && <span className="bg-sky text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
              </Link>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === c ? 'bg-navy text-white' : 'border border-gray-200 text-gray-500 hover:border-navy hover:text-navy'}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(p => (
              <div key={p.id} className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all">
                <div className="h-44 bg-gradient-to-br from-purple-900 to-navy flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform duration-300">{p.icon}</span>
                  {p.originalPrice && (
                    <span className="absolute top-3 left-3 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">
                      SALE
                    </span>
                  )}
                  {p.tags[0] && (
                    <span className="absolute top-3 right-3 text-xs bg-white/15 text-white px-2 py-0.5 rounded-full">
                      {p.tags[0]}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="text-xs text-purple-400 font-semibold mb-1">{p.category}</div>
                  <h3 className="text-sm font-bold text-navy mb-2 leading-snug">{p.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-yellow-400 text-xs">{'★'.repeat(Math.floor(p.rating))}</span>
                    <span className="text-xs text-gray-400">{p.rating} ({p.reviews}件)</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">{p.desc}</p>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-lg font-bold text-navy">¥{p.price.toLocaleString()}</span>
                    {p.originalPrice && <span className="text-xs text-gray-300 line-through">¥{p.originalPrice.toLocaleString()}</span>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(p.id)}
                      className={`flex-1 py-2.5 text-sm rounded-lg font-semibold transition-all ${
                        addedId === p.id ? 'bg-accent text-white' : 'bg-navy text-white hover:bg-navy-light'
                      }`}
                    >
                      {addedId === p.id ? '✓ 追加済み' : 'カートに追加'}
                    </button>
                    <button onClick={() => setShowNotice(true)}
                      className="px-3 py-2.5 border border-gray-200 text-gray-400 text-sm rounded-lg hover:border-sky hover:text-sky transition-all">
                      購入
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice */}
      {showNotice && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4" onClick={() => setShowNotice(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-navy font-serif font-bold text-xl mb-2">ECショップ 準備中</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              現在Shopifyとの連携設定中です。<br />開店までしばらくお待ちください。<br />
              <span className="font-semibold text-navy block mt-2">📧 shop@sorakazebase.jp</span>
            </p>
            <button onClick={() => setShowNotice(false)} className="w-full py-3 bg-purple-500 text-white rounded-xl font-semibold text-sm hover:bg-purple-400 transition-all">
              閉じる
            </button>
          </div>
        </div>
      )}
    </>
  );
}
