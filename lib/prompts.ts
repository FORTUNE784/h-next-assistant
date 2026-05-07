import { GenerateRequest } from "@/types";

export function buildPrompt(req: GenerateRequest): string {
  const { store, product, trend } = req;

  const imageNote = product.photo
    ? "※ 添付した商品画像から外観・素材感・雰囲気を読み取り、コンテンツに反映してください。"
    : "";

  const photoDescLine =
    !product.photo && product.photoDescription
      ? `\n- 商品の外観: ${product.photoDescription}`
      : "";

  return `あなたは「${store.nameJa}」（${store.descriptionJa}）の商品コンテンツスペシャリストです。
文体の指針: ${store.tone}
${imageNote ? "\n" + imageNote + "\n" : ""}
以下の商品情報と現在のトレンドをもとに、日本語で魅力的な商品コンテンツを生成してください。

【商品情報】
- 商品名: ${product.name}
- カテゴリ: ${product.category}
- 主な特徴: ${product.features}${photoDescLine}
- ターゲット: ${product.targetAudience}
- 価格帯: ${product.priceRange}

【取り入れるトレンド】
- トレンド名: ${trend.name}
- 説明: ${trend.description}
- キーワード: ${trend.keywords}

以下の形式でコンテンツを生成してください:

## 商品タイトル
[SEO最適化されたタイトル、最大40文字]

## キャッチコピー
[印象的な一言、最大20文字]

## 短い説明文
[商品カード・プレビュー用、2〜3文]

## 詳細説明文
[商品ページ用、2〜3段落]

## 主な特徴
[メインのベネフィットを強調した箇条書き5点]

## SEOキーワード
[関連キーワード10個、カンマ区切り]`;
}
