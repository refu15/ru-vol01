# Radio University — AI Strategy Report Vol.01

訪問介護シフト管理 SaaS の実装・セキュリティ・競合優位性に関する戦略レポート。
HTML / CSS / JavaScript のみの静的サイト。フレームワーク・ビルドツール不要。

**Live**: https://refu15.github.io/ru-vol01/

## 構成

```
.
├─ index.html          # 全コンテンツ（単一ページ）
├─ assets/
│  ├─ style.css        # エディトリアル白黒スタイル
│  └─ main.js          # スクロール進捗・ナビ追従・reveal
└─ README.md
```

## ローカル確認

```bash
python -m http.server 8000
# → http://localhost:8000
```

## デザイン方針

- 黒（`#0a0a0a`）と白（`#fafaf7`）のみ。グラデーション・シャドウ・角丸なし
- 見出しは Cormorant Garamond / Noto Serif JP（セリフ）、本文は Inter（サン）、コードは JetBrains Mono
- スクロール時の演出は最小限（fade-in のみ）
- 印刷物に近い情報密度・余白設計

## 章構成（8 章）

1. **Methodology** — レポート設計の前提
2. **Research Note** — 異領域研究者との対話設計（FRONTEO ケーススタディ）
3. **Caregiving** — シフトとルートの「3 層の壁」
4. **Architecture** — OR-Tools × LLM ハイブリッド
5. **Security** — 7 層のゼロトラスト
6. **Moat** — Speed / Knowledge / Network
7. **Critique** — Devil's Advocate の判決
8. **References** — 出典 27 件

## ライセンス

本レポートはリサーチ目的の公開資料です。
出典として明示している URL の各ページの著作権は各執筆者に帰属します。
