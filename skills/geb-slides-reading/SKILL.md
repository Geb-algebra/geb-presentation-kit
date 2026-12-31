---
name: geb-slides-reading
description: 配布・事前共有など、説明者なしでも読める資料を作成するときに使用する。
---

# geb Reading

## 情報の取捨・整理

- 資料のベースとなる原稿から情報量を落とさない。ただし、原稿の文章を全て文章のまま載せるという意味ではない。文章はなるべく抑え、図解や画像で表現する。

## 配色

[Reactテンプレート](assets/design.ts)は、このデザインの書体、色、余白と固定領域を実装している。

基本、以下の色だけを使用する。

- 背景: --background
- 塗りつぶし: 基本 --fill-color-1 のみ。 他の色が必要な場合のみ --fill-color-2
- 枠線: --border
- 文字 --foreground
- アクセント --primary
- 濃色背景の文字 --primary-foreground

資料の作成・検証・配布は `html-slides` に従う。各マスターのMDXの書き方は[記述ガイド](references/authoring-guide.md)を参照する。
