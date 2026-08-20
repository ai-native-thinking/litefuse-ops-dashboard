import Layout from "../components/Layout";
import { KpiGrid, DataTable, PageHeader, PeriodTabs } from "../components/UI";
import { LineChart, COLORS } from "../components/Charts";
import { mockData } from "../data/mock";

export default function Reliability() {
  const d = mockData.reliability;
  return (
    <Layout title="可靠性">
      <PageHeader title="可靠性" subtitle="成功率 · 延迟分位数 · 错误分析 · SLO 燃烧"><PeriodTabs /></PageHeader>
      <KpiGrid kpis={d.kpis} cols={6} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>P95 延迟趋势</span>
            <span className="badge green">SLO 目标 &lt;800ms</span>
          </div>
          <LineChart labels={d.latencyTrend.labels} data={d.latencyTrend.data} color={COLORS.purple} height={120} showAxis />
        </div>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>SLO 错误预算燃烧</span>
            <span className="badge red">预计 12 天耗尽</span>
          </div>
          <LineChart labels={d.sloBurn.labels} data={d.sloBurn.data} color={COLORS.red} height={120} showAxis fill={false} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>重试率趋势</span>
          <LineChart labels={d.retryTrend.labels} data={d.retryTrend.data} color={COLORS.amber} height={80} />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>缓存命中率趋势</span>
          <LineChart labels={d.cacheHit.labels} data={d.cacheHit.data} color={COLORS.green} height={80} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>延迟分位数 (按功能)</span>
          <DataTable
            columns={[
              { key: "feature", label: "功能" },
              { key: "p50", label: "P50" },
              { key: "p95", label: "P95" },
              { key: "p99", label: "P99" },
            ]}
            rows={d.latencyByFeature}
          />
        </div>
        <div className="card">
          <span style={{ fontWeight: 600, fontSize: 13, display: "block", marginBottom: 8 }}>错误分类统计</span>
          <DataTable
            columns={[
              { key: "type", label: "错误类型" },
              { key: "count", label: "次数" },
              { key: "share", label: "占比" },
              { key: "trend", label: "趋势" },
            ]}
            rows={d.errors}
          />
        </div>
      </div>
    </Layout>
  );
}
