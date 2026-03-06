"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/app/data";

type ApiResponse = {
  profile: {
    name: string;
    title: string;
    goal: string;
    email: string;
    github: string;
    strengths: string[];
  };
  projects: Project[];
  timeline: { year: string; text: string }[];
  message: string;
  generatedAt: string;
};

export default function PortfolioPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/profile", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("プロフィール情報の取得に失敗しました");
        }
        const json: ApiResponse = await response.json();
        setData(json);
      } catch (e) {
        const message = e instanceof Error ? e.message : "不明なエラーが発生しました";
        setError(message);
      }
    };

    void load();
  }, []);

  if (error) {
    return <main className="container">エラー: {error}</main>;
  }

  if (!data) {
    return <main className="container">読み込み中...</main>;
  }

  return (
    <main className="container">
      <section className="hero card">
        <p className="label">PORTFOLIO</p>
        <h1>{data.profile.name}</h1>
        <p>{data.profile.title}</p>
        <p>{data.profile.goal}</p>
        <div className="links">
          <a href={`mailto:${data.profile.email}`}>{data.profile.email}</a>
          <a href={data.profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </section>

      <section className="card">
        <h2>自己PR（動的表示）</h2>
        <p>{data.message}</p>
        <p className="timestamp">更新時刻: {new Date(data.generatedAt).toLocaleString("ja-JP")}</p>
      </section>

      <section className="card">
        <h2>強み</h2>
        <ul>
          {data.profile.strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>制作実績</h2>
        <div className="grid">
          {data.projects.map((project) => (
            <article className="project" key={project.title}>
              <h3>{project.title}</h3>
              <p>
                <strong>{project.role}</strong> / {project.period}
              </p>
              <p>{project.summary}</p>
              <p className="skills">{project.skills.join(" / ")}</p>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noreferrer">
                  プロジェクトを見る
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>成長タイムライン</h2>
        <div className="timeline">
          {data.timeline.map((item) => (
            <div key={item.year}>
              <p className="year">{item.year}</p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
