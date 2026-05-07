import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { GenerateRequest } from "@/types";
import { buildPrompt } from "@/lib/prompts";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const body: GenerateRequest = await req.json();

  if (!body.store || !body.product?.name || !body.trend?.name) {
    return new Response("必須フィールドが不足しています", { status: 400 });
  }

  const prompt = buildPrompt(body);

  const { product } = body;
  const userContent: Anthropic.Messages.MessageParam["content"] = product.photo
    ? [
        {
          type: "image",
          source: {
            type: "base64",
            media_type: (product.photoMediaType ?? "image/jpeg") as
              | "image/jpeg"
              | "image/png"
              | "image/gif"
              | "image/webp",
            data: product.photo,
          },
        },
        { type: "text", text: prompt },
      ]
    : prompt;

  const stream = await client.messages.stream({
    model: "claude-opus-4-5",
    max_tokens: 2048,
    system:
      "あなたはプロのECサイト向け商品コンテンツライターです。魅力的で購買意欲を高める日本語コピーを作成してください。",
    messages: [{ role: "user", content: userContent }],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === "content_block_delta" &&
          chunk.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
    cancel() {
      stream.controller.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
