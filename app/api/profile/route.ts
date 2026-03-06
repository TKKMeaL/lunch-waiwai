import { NextResponse } from "next/server";
import { profile, projects, timeline } from "@/app/data";

const messages = [
  "失敗を分解して次に活かせるのが私の強みです。",
  "小さく作って早く改善する開発スタイルを大切にしています。",
  "使いやすさと保守性のバランスを常に意識しています。"
];

export async function GET() {
  const message = messages[Math.floor(Math.random() * messages.length)];

  return NextResponse.json({
    profile,
    projects,
    timeline,
    message,
    generatedAt: new Date().toISOString()
  });
}
