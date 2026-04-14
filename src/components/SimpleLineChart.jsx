import React from "react";

export default function SimpleLineChart() {
  return (
    <svg viewBox="0 0 640 300" className="line-chart" role="img" aria-label="Bumping rates over time">
      <polyline
        fill="none"
        stroke="#1b4f8f"
        strokeWidth="5"
        points="20,82 80,78 140,76 200,70 260,79 320,106 380,146 440,114 500,110 560,168 620,126"
      />
      <line x1="20" y1="260" x2="620" y2="260" stroke="#222" strokeWidth="2" />
      <line x1="20" y1="20" x2="20" y2="260" stroke="#222" strokeWidth="2" />
    </svg>
  );
}
