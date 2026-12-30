# Reading資料の書き方

MDXにページの順序と論旨を記す。`content` の本文はページごとに専用のTSXファイルを作り、リード文の後に配置する。
本文の文字サイズは16〜24ptに収める。

| マスター | Directive内の記述 |
|---|---|
| `title` | H1に題名を書く。続けて著者と日付を別々の段落に書く。 |
| `chapter` | H1に章題を書く。次の段落に章の導入文を書く。 |
| `content` | H1に主題を書く。最初の段落に結論を書く。続けて図解や根拠を置く。 |

```mdx
import Evidence from './Evidence'

export const design = 'geb-slides-reading'

:::title
# 週次定例の見直し

Geb

2026-12-30
:::

:::chapter
# 試行案

進捗を前日までに共有し、会議では判断と相談に時間を使う。
:::

:::content
# 会議枠の比較

週次定例を30分に短縮する。

<Evidence />
:::
```
