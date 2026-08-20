import { useState } from "react";

export function PeriodTabs({ defaultActive = "day" }) {
  const [active, setActive] = useState(defaultActive);
  const tabs = ["日", "周", "月", "自定义"];
  return (
    <div className="period-tabs">
      {tabs.map((t) => (
        <button
          key={t}
          className={`period-tab ${active === t ? "active" : ""}`}
          onClick={() => setActive(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function KpiGrid({ kpis, cols = 4 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
      {kpis.map((kpi, i) => (
        <div key={i} className="metric-card">
          <div className="metric-label">{kpi.label}</div>
          <div className="metric-value">{kpi.value}</div>
          <div className={`metric-delta ${kpi.trend || "neutral"}`}>
            {kpi.delta}
          </div>
        </div>
      ))}
    </div>
  );
}

export function DataTable({ columns, rows }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {columns.map((c) => (
              <td key={c.key}>
                {c.render ? c.render(row[c.key], row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HealthTable({ rows }) {
  return (
    <table className="data-table">
      <thead>
        <tr><th>指标</th><th>当前</th><th>状态</th></tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td>{r.metric}</td>
            <td style={{ fontWeight: 500 }}>{r.value}</td>
            <td>
              <span className={`status-dot ${r.status}`}></span>
              {r.status === "green" ? "正常" : r.status === "amber" ? "关注" : "异常"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function TrendIcon({ trend }) {
  if (trend === "up") return <span style={{ color: "var(--green)" }}>↑</span>;
  if (trend === "down") return <span style={{ color: "var(--red)" }}>↓</span>;
  return <span style={{ color: "var(--text-tertiary)" }}>→</span>;
}

export function SectionTitle({ children }) {
  return <p style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>{children}</p>;
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
      <div>
        <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{title}</p>
        {subtitle && (
          <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "4px 0 0" }}>{subtitle}</p>
        )}
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {children}
      </div>
    </div>
  );
}
