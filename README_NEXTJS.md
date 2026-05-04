# そらかぜBase - Next.js版ウェブサイト

栃木県塩谷町の旧船生西小学校をスカイモビリティの拠点として再利用する「そらかぜBase」のモダンなウェブサイト。

## 🚀 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/) (App Router)
- **言語**: [TypeScript](https://www.typescriptlang.org/)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/)
- **フォント**: [Google Fonts](https://fonts.google.com/) (Noto Serif JP, Noto Sans JP)
- **ランタイム**: Node.js

## 📦 インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# プロダクション用ビルド
npm run build

# ビルド後の本番実行
npm start
```

開発サーバーは `http://localhost:3000` で起動します。

## 📁 プロジェクト構造

```
web/
├── app/
│   ├── layout.tsx              # ルートレイアウト
│   ├── page.tsx                # ホームページ
│   ├── globals.css             # グローバルスタイル
│   ├── about/                  # そらかぜBaseとは
│   ├── business/               # 事業紹介
│   ├── community/              # 塩谷町の皆様へ
│   ├── company/                # 運営会社
│   ├── access/                 # アクセス
│   └── contact/                # お問い合わせ
├── components/
│   ├── Header.tsx              # ナビゲーションヘッダー
│   ├── Footer.tsx              # フッター
│   └── Counter.tsx             # カウンター機能
├── public/                     # 静的ファイル
├── package.json
├── tailwind.config.ts          # Tailwind設定
├── next.config.ts              # Next.js設定
└── tsconfig.json               # TypeScript設定
```

## 🎨 カラースキーム

- **Navy**: `#0d1b2e` (メイン背景)
- **Sky Blue**: `#4da8da` (アクセント)
- **Accent Green**: `#60c0a0` (セカンダリー)
- **Off-white**: `#f7f9fb` (背景)

## ⚙️ 主な機能

### 1. レスポンシブデザイン
- モバイル、タブレット、デスクトップ対応
- ハンバーガーメニュー実装

### 2. ページルーティング
- ホーム
- そらかぜBaseとは
- 事業紹介（4タブ）
- 塩谷町の皆様へ
- 運営会社
- アクセス
- お問い合わせ

### 3. インタラクティブ要素
- スムーススクロール
- アニメーション効果
- タブナビゲーション
- フォーム送信

### 4. パフォーマンス最適化
- 画像最適化
- コード分割
- キャッシング

## 🔧 開発のヒント

### フォント追加
`app/layout.tsx` でGoogle Fontsのフォントを追加できます。

### スタイルのカスタマイズ
`tailwind.config.ts` でカラーやテーマをカスタマイズできます。

### アニメーション
`app/globals.css` で各種アニメーションが定義されています。

## 📝 環境変数

必要に応じて `.env.local` ファイルを作成してください：

```env
# 例: メール送信サービスの設定
NEXT_PUBLIC_SITE_URL=https://sorakazebase.jp
```

## 🚀 デプロイ

### Vercel（推奨）
```bash
# Vercelをインストール
npm i -g vercel

# デプロイ
vercel
```

### その他のプラットフォーム
Next.js 16 は以下のプラットフォームをサポートしています：
- Netlify
- AWS Amplify
- Docker
- Traditional Node.js servers

## 📧 お問い合わせ

sorakazebase@gmail.com

## 📄 ライセンス

© 2025 KIPプランニング合同会社

## 🔄 ブラウザ対応

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

---

**開発開始日**: 2026年4月16日
