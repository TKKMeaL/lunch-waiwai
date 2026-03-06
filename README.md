# 就活向けポートフォリオ（Vercel デプロイ対応）

学生が就活で使える、シンプルな動的ポートフォリオサイトです。  
`/api/profile` のレスポンスを画面側で取得して表示するため、Vercel 上でも動的に内容（メッセージ・生成時刻）が更新されます。

## 技術スタック
- Next.js 14 (App Router)
- TypeScript
- Vercel (Serverless Functions + Hosting)

## ローカル起動
```bash
npm install
npm run dev
```

## Vercel にデプロイ
1. GitHub に push
2. Vercel で `New Project` -> このリポジトリを選択
3. Framework Preset は `Next.js` のままで OK
4. `Deploy` を押す

これだけでデプロイできます。追加の外部インフラは不要です。

## カスタマイズポイント
- `app/data.ts` のプロフィールと実績を自分の情報に置き換える
- `app/api/profile/route.ts` の `messages` を自己PR用に調整する
- `app/globals.css` でデザインを整える
