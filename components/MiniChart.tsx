"use client";
import React from "react";

export function MiniChart({
  title,
  description,
  data,
  height = 200,
}: {
  title: string;
  description: string;
  data: number[];
  height?: number;
}) {
  const width = 560;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const norm = (v: number) => (1 - (v - min) / (max - min || 1)) * (height - 20) + 10;
  const step = width / (data.length - 1);
  const d = data.map((v, i) => `${i === 0 ? "M" : "L"} ${i * step},${norm(v)}`).join(" ");

  return (
    <figure className="card">
      <figcaption style={{ marginBottom: ".75rem", fontSize:14, color:"#a3a3a3" }}>{title}</figcaption>
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={description}>
        <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </figure>
  );
}