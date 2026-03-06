export type Project = {
  title: string;
  role: string;
  period: string;
  summary: string;
  skills: string[];
  link?: string;
};

export const profile = {
  name: "山田 太郎",
  title: "情報工学科 4年 / Webエンジニア志望",
  goal: "ユーザーに届くサービスを作るフルスタックエンジニアを目指しています。",
  email: "taro.yamada@example.com",
  github: "https://github.com/example",
  strengths: [
    "要件整理から実装まで一気通貫で進める推進力",
    "React / Next.js を使ったUI改善",
    "チーム開発でのレビューとドキュメント整備"
  ]
};

export const projects: Project[] = [
  {
    title: "学内サークル向けイベント管理アプリ",
    role: "フロントエンド・バックエンド",
    period: "2025.04 - 2025.07",
    summary:
      "参加登録、リマインド配信、当日チェックインを一元化。運営の工数を約40%削減しました。",
    skills: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    link: "https://example-event-app.vercel.app"
  },
  {
    title: "就活ログ分析ダッシュボード",
    role: "個人開発",
    period: "2025.08 - 2025.09",
    summary:
      "応募企業・選考状況・対策メモを可視化し、週次振り返りを高速化。意思決定時間を短縮しました。",
    skills: ["React", "Recharts", "Tailwind CSS", "Vercel"],
    link: "https://example-joblog.vercel.app"
  },
  {
    title: "研究室備品の貸出管理ツール",
    role: "チーム開発（3名）",
    period: "2024.11 - 2025.02",
    summary:
      "貸出・返却・在庫確認をWeb化。LINE通知とCSV出力で事務作業を効率化しました。",
    skills: ["Node.js", "Express", "SQLite", "Docker"]
  }
];

export const timeline = [
  { year: "2023", text: "Web制作の学習を開始。HTML/CSS/JavaScriptを習得。" },
  { year: "2024", text: "研究室配属。データ分析と可視化のプロジェクトに参加。" },
  { year: "2025", text: "Next.js中心に個人開発を継続し、就活向け成果物を拡充。" }
];
