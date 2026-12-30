# Talking資料の書き方

**Talkingの通常ページは、一行の要点から始める。**
話し手の説明を補う図解は、同じページの要点に続けて配置する。

MDXにページの順序と論旨を記す。`content` の本文はページごとに専用のTSXファイルを作り、リード文の後に配置する。
本文の文字サイズは32〜48ptに収める。

| マスター | Directive内の記述 |
|---|---|
| `title` | H1に題名を書く。続けて著者と日付を別々の段落に書く。 |
| `content` | 最初の段落をリード文に使う。続けて図解を置く。 |

```mdx
import Comparison from './Comparison'

export const design = 'geb-slides-talking'

:::title
# 週次定例の見直し

Geb

2026-12-30
:::

:::content
週次定例を60分から30分に短縮する

<Comparison />
:::
```
