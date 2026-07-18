# 朱音澪 — R18 プロフィールサイト試作

[femdomian.com](https://femdomian.com/about/) のような雰囲気を参考にした、**ダミー名義の試作サイト**です。  
友達が Web に詳しくなくても、文章・写真・お知らせを自分で更新できる構成にしています。

## できること

- 年齢確認ゲート（18+ / Remember me）
- HOME / ABOUT / GALLERY / NEWS
- Decap CMS（`/admin/`）から文章・画像・お知らせを編集
- Netlify で公開テスト

## 必要なもの

- Node.js 20 以降
- （公開時）GitHub アカウント + Netlify アカウント

## ローカルで見る

```bash
npm install
npm run dev
```

ブラウザで http://localhost:4321 を開きます。

### CMS をローカルで試す

別ターミナルで:

```bash
npm run cms
```

その後 http://localhost:4321/admin/ を開きます。  
`local_backend: true` のため、ローカルでは Netlify Identity なしで編集できます。

## 友達向け：更新のしかた（本番イメージ）

1. サイトの `/admin/` を開く
2. Netlify Identity でログイン（初回は招待メールから登録）
3. **ABOUT** / **お知らせ** / **ギャラリー** を編集して保存
4. 数分待つとサイトに反映される（Netlify が自動ビルド）

| 直したいもの | CMS の場所 |
|---|---|
| 名前・ストーリー・哲学 | ABOUT → プロフィール |
| お知らせ | お知らせ → 新規 or 編集 |
| 写真 | ギャラリー → 新規 or 編集 |

## Netlify で公開テストする手順

1. このフォルダを GitHub リポジトリに push する
2. [Netlify](https://app.netlify.com/) で **Add new site → Import an existing project**
3. リポジトリを選ぶ（Build command: `npm run build` / Publish: `dist` ※ `netlify.toml` 済み）
4. デプロイ後、サイト設定で次を有効化:
   - **Identity** → Enable Identity
   - **Identity → Registration** → Invite only 推奨
   - **Identity → Services → Git Gateway** → Enable
5. Identity から友達（または自分）を Invite
6. `https://あなたのサイト.netlify.app/admin/` でログインして編集テスト

公開URLは Netlify のダッシュボードに表示されます。

## 注意

- 名前・文章・写真はすべて**架空のダミー**です
- 検索エンジン向けに `noindex` を付けています（試作のため）
- 届出文言はプレースホルダです。本番では正式な表記に差し替えてください
- セッション料金・予約・決済は未実装です

## よく使うコマンド

```bash
npm run dev      # 開発サーバー
npm run build    # 本番ビルド
npm run preview  # ビルド結果の確認
npm run cms      # ローカル CMS 用プロキシ
```
