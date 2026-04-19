# 🐋 YOHAKU（余白）

> *A mental health memo app that gives you space to breathe.*
> 心にあるものを、そっと置いてください。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![Anthropic](https://img.shields.io/badge/AI-Anthropic%20Claude-blueviolet)](https://anthropic.com)

---

## 📖 アプリについて

**YOHAKU（余白）** は、精神保健福祉士（PSW）の視点をもとに設計されたメンタルヘルス・メモアプリです。

タスクを「こなす」のではなく、頭の中にあることを書き出す（外在化する）ことで心を整え、完了するたびに「自分を認める」体験を積み重ねていくことができます。

### コアバリュー

- **脳のデフラグ** — 書き出すことで思考を整理し、心の負荷を下げる
- **完了の儀式** — 光の粒アニメーション＋ハプティクスで「手放す」体験を演出
- **自己肯定感の育成** — PSW監修の共感メッセージで小さな達成を承認する
- **AI心の状態分析** — Anthropic Claude APIによるやさしいフィードバック

---

## ✨ 主な機能

| 機能 | 説明 |
|------|------|
| 📝 メモ追加 | カテゴリ選択＋やさしいプレースホルダーで入力ハードルを下げる |
| 🫧 完了の儀式 | 光の粒アニメーション・バイブレーション・PSW共感メッセージ |
| 🏷 カテゴリ分類 | からだ・こころ・くらし・たのしみ の4カテゴリ |
| 🌊 AI心の状態分析 | 今の気持ち・今日の強み・セルフケア提案・アファメーション |
| 💾 自動保存 | localStorage による永続化（アカウント不要） |

---

## 🚀 使い方（3ステップ）

### 1. リポジトリをクローン

```bash
git clone https://github.com/YOUR_USERNAME/yohaku.git
cd yohaku
```

### 2. 依存関係をインストール

```bash
npm install
```

### 3. 開発サーバーを起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

---

## 🌊 AI分析機能のセットアップ

AI心の状態分析には **Anthropic API キー** が必要です。

### 手順

1. [Anthropic Console](https://console.anthropic.com) でAPIキーを取得
2. プロジェクトルートに `.env` ファイルを作成：

```env
VITE_ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
```

> **⚠️ 注意**  
> `.env` ファイルは `.gitignore` に含まれています。APIキーを絶対にコミットしないでください。  
> 本番環境ではサーバーサイドプロキシ経由でのAPI呼び出しを強く推奨します。

### APIキーなしでも使えます

APIキーを設定しない場合、AI分析機能以外のすべての機能（メモ追加・完了の儀式・カテゴリ・データ保存）は正常に動作します。

---

## 🏗 技術スタック

| レイヤー | 技術 |
|----------|------|
| フロントエンド | React 18 + JSX |
| スタイリング | インラインスタイル（CSS-in-JS） |
| フォント | M PLUS Rounded 1c（Google Fonts） |
| データ保存 | localStorage |
| AI | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| ビルドツール | Vite |

---

## 📁 ファイル構成

```
yohaku/
├── src/
│   ├── App.jsx          # メインアプリケーション
│   ├── components/
│   │   ├── MemoItem.jsx     # メモアイテム（完了アニメーション含む）
│   │   ├── AIPanel.jsx      # AI心の状態分析パネル
│   │   ├── AddModal.jsx     # メモ追加モーダル
│   │   ├── Toast.jsx        # PSW共感メッセージ
│   │   ├── Particle.jsx     # 光の粒アニメーション
│   │   ├── WatercolorBg.jsx # 水彩背景
│   │   └── CategoryBadge.jsx
│   ├── constants.js     # PSWメッセージ・カテゴリ定義
│   └── storage.js       # localStorage ユーティリティ
├── public/
│   └── index.html
├── .env.example         # 環境変数テンプレート
├── .gitignore
├── package.json
├── vite.config.js
├── LICENSE              # MIT License
└── README.md
```

---

## 🎨 カスタマイズ

### PSW共感メッセージを変更する

`src/constants.js` の `PSW_MESSAGES` 配列を編集してください：

```js
export const PSW_MESSAGES = [
  "一歩進みましたね。\nそれだけで十分です。",
  // ← ここにメッセージを追加・変更
];
```

### カテゴリを追加する

`src/constants.js` の `CATEGORIES` 配列に追加できます：

```js
export const CATEGORIES = [
  { id: "body", label: "からだ", emoji: "🌿", color: "...", bg: "..." },
  // ← 新しいカテゴリを追加
];
```

### カラーテーマを変更する

水彩背景の色は `src/components/WatercolorBg.jsx` の各blobの `background` プロパティで調整できます。

---

## 🤝 コントリビュート

プルリクエスト・Issue・フィードバックはいつでも歓迎です！

```bash
# フォークしてブランチを切る
git checkout -b feature/your-feature-name

# 変更をコミット
git commit -m "feat: add your feature"

# プッシュしてPRを作成
git push origin feature/your-feature-name
```

### コントリビューションガイドライン

- このアプリのコアバリュー（心の余白・自己肯定感・共感）を大切にしてください
- UIの変更はシンプルさと余白を保つよう心がけてください
- 精神保健に関わるメッセージの変更は慎重に行ってください

---

## 🗺 ロードマップ

- [ ] Firebase連携による複数デバイス同期
- [ ] Gemini APIによる長期的な心の変化の可視化
- [ ] PWA対応（オフライン使用・ホーム画面追加）
- [ ] Flutter / React Native によるネイティブアプリ化
- [ ] 週次・月次のふりかえり機能
- [ ] 支援者（PSW・カウンセラー）との共有モード

---

## ⚠️ 免責事項

このアプリは**一般的なウェルネス目的**で設計されており、医療・精神科的診断や治療の代替となるものではありません。

精神的な不調を感じている場合は、専門の医療機関または相談窓口にご相談ください。

- **よりそいホットライン**: 0120-279-338（24時間）
- **こころの健康相談統一ダイヤル**: 0570-064-556

---

## 📄 ライセンス

[MIT License](./LICENSE) © 2025 YOHAKU Contributors

---

<div align="center">
  🐋 &nbsp; <em>余白は、あなたの権利です。</em>
</div>
