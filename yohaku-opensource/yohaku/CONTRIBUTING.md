# 🌊 コントリビューションガイド

YOHAKUへの貢献に興味を持っていただき、ありがとうございます。

## このプロジェクトが大切にしていること

YOHAKUは「心の余白」をテーマにしたアプリです。  
コントリビューションの際は、以下の価値観を共有していただけると嬉しいです。

- **シンプルさ** — 機能を増やすより、今ある機能を丁寧に育てる
- **共感** — ユーザーが感じる不安や焦りに寄り添う設計を心がける
- **余白** — UIは情報密度を低く保ち、視覚的な「空気感」を大切に

## 貢献の方法

### 🐛 バグ報告

[Issues](https://github.com/YOUR_USERNAME/yohaku/issues) から報告してください。  
以下を含めると助かります：
- 発生した環境（OS・ブラウザ・バージョン）
- 再現手順
- 期待する動作と実際の動作

### 💡 機能提案

新機能のアイデアも Issues でお聞かせください。  
特に精神保健・セルフケアの観点からのご意見を歓迎します。

### 🔧 コードの変更

```bash
# 1. フォーク後、クローン
git clone https://github.com/YOUR_USERNAME/yohaku.git
cd yohaku

# 2. 依存関係をインストール
npm install

# 3. 作業ブランチを作成
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description

# 4. 開発サーバーを起動して確認
npm run dev

# 5. コミット（conventional commits 推奨）
git commit -m "feat: ○○機能を追加"
git commit -m "fix: ○○のバグを修正"
git commit -m "docs: READMEを更新"

# 6. プッシュしてPRを作成
git push origin feature/your-feature-name
```

## 注意事項

- **PSW共感メッセージの変更**は慎重にお願いします。精神保健に関わる言葉は、受け取る人によって大きく影響が異なります
- **APIキーは絶対にコミットしないでください**。`.env` は `.gitignore` に含まれています
- UIの変更は、できるだけ「余白」と「やさしさ」を保つようにしてください

ご不明な点はお気軽に Issue でご質問ください 🐋
