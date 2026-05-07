"use client";

import { useState, useRef } from "react";
import { Store, ProductData, TrendData, EMPTY_PRODUCT, EMPTY_TREND } from "@/types";
import { stores } from "@/lib/stores";

type Status = "idle" | "loading" | "streaming" | "done" | "error";

interface PresetTrend {
  label: string;
  data: TrendData;
}

const PRESET_TRENDS: Record<string, PresetTrend[]> = {
  pottery: [
    {
      label: "マインドフルネス",
      data: {
        name: "マインドフルネス",
        description: "日常の中に静かな時間を取り入れ、心の安定を求めるライフスタイル",
        keywords: "瞑想, 癒し, 自分時間, スローライフ, 丁寧な暮らし",
      },
    },
    {
      label: "サステナブル",
      data: {
        name: "サステナブル",
        description: "長く使えるものを大切に、環境に配慮したものづくりへの関心",
        keywords: "エコ, 環境配慮, 長持ち, 手仕事, 一生もの",
      },
    },
    {
      label: "和モダン",
      data: {
        name: "和モダン",
        description: "伝統的な日本美を現代の暮らしに取り入れるインテリア・器ブーム",
        keywords: "和風, 日本美, 伝統工芸, モダン, インテリア",
      },
    },
    {
      label: "ギフト需要",
      data: {
        name: "ギフト需要",
        description: "特別な贈り物として工芸品・一点ものが選ばれるトレンド",
        keywords: "プレゼント, 贈り物, 一点もの, 特別感, 手土産",
      },
    },
  ],
  fashion: [
    {
      label: "Y2Kファッション",
      data: {
        name: "Y2Kファッション",
        description: "2000年代初頭のファッションが若い世代に再ブーム",
        keywords: "Y2K, 2000年代, レトロ, ローライズ, ラメ",
      },
    },
    {
      label: "サステナブルファッション",
      data: {
        name: "サステナブルファッション",
        description: "環境負荷を減らすため古着・リユースへの関心が高まるトレンド",
        keywords: "エコ, リユース, 古着, サステナブル, 地球環境",
      },
    },
    {
      label: "ストリート系",
      data: {
        name: "ストリート系",
        description: "都市カルチャーを背景にしたカジュアルでエッジの効いたスタイル",
        keywords: "ストリート, スケーター, オーバーサイズ, グラフィック, 個性",
      },
    },
    {
      label: "ヴィンテージブーム",
      data: {
        name: "ヴィンテージブーム",
        description: "希少性・一点ものとしてのヴィンテージ古着への需要増加",
        keywords: "ヴィンテージ, 希少, 一点もの, 掘り出し物, こだわり",
      },
    },
  ],
};

interface Section {
  heading: string;
  content: string;
}

const SECTION_HEADINGS = [
  "商品タイトル",
  "キャッチコピー",
  "短い説明文",
  "詳細説明文",
  "主な特徴",
  "SEOキーワード",
];

function parseOutput(text: string): Section[] {
  const sections: Section[] = [];
  const parts = text.split(/^## /m).filter(Boolean);

  for (const part of parts) {
    const newline = part.indexOf("\n");
    if (newline === -1) continue;
    const heading = part.slice(0, newline).trim();
    const content = part.slice(newline + 1).trim();
    if (SECTION_HEADINGS.some((h) => heading.includes(h)) && content) {
      sections.push({ heading, content });
    }
  }

  return sections;
}

function CopyButton({ text, label = "コピー" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
    >
      {copied ? "コピー済み ✓" : label}
    </button>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400";

export default function Home() {
  const [store, setStore] = useState<Store | null>(null);
  const [product, setProduct] = useState<ProductData>(EMPTY_PRODUCT);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [trend, setTrend] = useState<TrendData>(EMPTY_TREND);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      const base64 = dataUrl.split(",")[1];
      setPhotoPreview(dataUrl);
      setProduct((prev) => ({ ...prev, photo: base64, photoMediaType: file.type }));
    };
    reader.readAsDataURL(file);
  }

  function handleImageClear() {
    setPhotoPreview(null);
    setProduct((prev) => ({ ...prev, photo: undefined, photoMediaType: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const canGenerate = !!store && !!product.name.trim() && !!trend.name.trim();

  async function handleGenerate() {
    if (!canGenerate) return;
    setOutput("");
    setErrorMsg("");
    setStatus("loading");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ store, product, trend }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }

      setStatus("streaming");
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setOutput((prev) => prev + decoder.decode(value, { stream: true }));
      }

      setStatus("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "エラーが発生しました。");
      setStatus("error");
    }
  }

  function handleReset() {
    setStore(null);
    setProduct(EMPTY_PRODUCT);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setTrend(EMPTY_TREND);
    setOutput("");
    setStatus("idle");
    setErrorMsg("");
  }

  const sections = status === "done" ? parseOutput(output) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">h-next assistant</h1>
            <p className="text-xs text-gray-500 mt-0.5">AI商品コンテンツ生成ツール</p>
          </div>
          {(status === "done" || status === "error") && (
            <button
              onClick={handleReset}
              className="text-sm text-gray-500 hover:text-gray-700 underline underline-offset-2"
            >
              最初からやり直す
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* Input panel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-7">
          {/* Store Selector */}
          <section>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">ショップ選択</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {stores.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStore(s)}
                  className={`text-left p-4 rounded-lg border-2 transition-colors ${
                    store?.id === s.id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  <div className="font-medium text-sm text-gray-900">{s.nameJa}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.descriptionJa}</div>
                </button>
              ))}
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Product Form */}
          <section>
            <h2 className="text-sm font-semibold text-gray-700 mb-4">商品情報</h2>
            <div className="space-y-4">
              <Field label="商品名" required>
                <input
                  type="text"
                  value={product.name}
                  onChange={(e) => setProduct({ ...product, name: e.target.value })}
                  placeholder="例: 波佐見焼 湯のみ"
                  className={inputCls}
                />
              </Field>
              <Field label="カテゴリ">
                <input
                  type="text"
                  value={product.category}
                  onChange={(e) => setProduct({ ...product, category: e.target.value })}
                  placeholder="例: 食器・茶道具"
                  className={inputCls}
                />
              </Field>
              <Field label="主な特徴">
                <textarea
                  value={product.features}
                  onChange={(e) => setProduct({ ...product, features: e.target.value })}
                  placeholder="例: 手びねり成形、自然釉、一点もの"
                  rows={2}
                  className={`${inputCls} resize-none`}
                />
              </Field>
              <Field label="商品写真">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="hidden"
                />
                {photoPreview ? (
                  <div className="flex items-start gap-3">
                    <img
                      src={photoPreview}
                      alt="商品プレビュー"
                      className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                    />
                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                      >
                        画像を変更
                      </button>
                      <button
                        type="button"
                        onClick={handleImageClear}
                        className="text-xs text-gray-400 hover:text-red-500 font-medium"
                      >
                        削除
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 text-sm border border-dashed border-gray-300
                               rounded-lg text-gray-500 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                    </svg>
                    画像をアップロード
                  </button>
                )}
              </Field>
              <Field label={`商品外観の説明${photoPreview ? "（任意 — 画像から自動認識）" : ""}`}>
                <input
                  type="text"
                  value={product.photoDescription ?? ""}
                  onChange={(e) => setProduct({ ...product, photoDescription: e.target.value })}
                  placeholder={photoPreview ? "例: 白い釉薬に青みがかった模様（省略可）" : "例: 白い釉薬に青みがかった模様"}
                  className={inputCls}
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="ターゲット">
                  <input
                    type="text"
                    value={product.targetAudience}
                    onChange={(e) => setProduct({ ...product, targetAudience: e.target.value })}
                    placeholder="例: 30〜50代の茶道愛好家"
                    className={inputCls}
                  />
                </Field>
                <Field label="価格帯">
                  <input
                    type="text"
                    value={product.priceRange}
                    onChange={(e) => setProduct({ ...product, priceRange: e.target.value })}
                    placeholder="例: 8,000〜15,000円"
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>
          </section>

          <div className="border-t border-gray-100" />

          {/* Trend Form */}
          <section>
            <h2 className="text-sm font-semibold text-gray-700 mb-4">トレンド情報</h2>
            {store && PRESET_TRENDS[store.category] && (
              <div className="flex flex-wrap gap-2 mb-4">
                {PRESET_TRENDS[store.category].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setTrend(preset.data)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                      trend.name === preset.data.name
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-600 border-gray-300 hover:border-indigo-400 hover:text-indigo-600"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-4">
              <Field label="トレンド名" required>
                <input
                  type="text"
                  value={trend.name}
                  onChange={(e) => setTrend({ ...trend, name: e.target.value })}
                  placeholder="例: マインドフルネス"
                  className={inputCls}
                />
              </Field>
              <Field label="トレンドの説明">
                <textarea
                  value={trend.description}
                  onChange={(e) => setTrend({ ...trend, description: e.target.value })}
                  placeholder="例: 日常の中に静かな時間を取り入れ、心の安定を求めるライフスタイル"
                  rows={2}
                  className={`${inputCls} resize-none`}
                />
              </Field>
              <Field label="キーワード">
                <input
                  type="text"
                  value={trend.keywords}
                  onChange={(e) => setTrend({ ...trend, keywords: e.target.value })}
                  placeholder="例: 瞑想, 癒し, 自分時間, スローライフ"
                  className={inputCls}
                />
              </Field>
            </div>
          </section>

          {/* Generate Button */}
          <div className="pt-1">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || status === "loading" || status === "streaming"}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium
                         hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {status === "loading" || status === "streaming"
                ? "生成中…"
                : "コンテンツを生成する"}
            </button>
            {!canGenerate && status === "idle" && (
              <p className="mt-2 text-xs text-gray-400">
                ショップを選択し、商品名とトレンド名を入力してください。
              </p>
            )}
          </div>
        </div>

        {/* Streaming preview */}
        {status === "streaming" && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-500 mb-4">生成中...</h2>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
              {output}
              <span className="inline-block w-1.5 h-4 bg-indigo-500 ml-0.5 animate-pulse align-text-bottom" />
            </pre>
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="bg-white rounded-xl border border-red-200 p-6">
            <p className="text-sm text-red-500">{errorMsg}</p>
          </div>
        )}

        {/* Results — parsed sections */}
        {status === "done" && sections.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">生成されたコンテンツ</h2>
              <CopyButton text={output} label="すべてコピー" />
            </div>
            {sections.map((section) => (
              <div
                key={section.heading}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {section.heading}
                  </h3>
                  <CopyButton text={section.content} />
                </div>
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
                  {section.content}
                </pre>
              </div>
            ))}
          </div>
        )}

        {/* Fallback: done but parsing yielded nothing */}
        {status === "done" && sections.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-500">生成されたコンテンツ</h2>
              <CopyButton text={output} />
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans leading-relaxed">
              {output}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
