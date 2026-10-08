# Litefuse Ops Dashboard

Litefuse 平台运营后台 — 面向管理者的跨组织、跨项目全局运营视图。

在线预览：**[https://ai-native-thinking.github.io/litefuse-ops-dashboard/](https://ai-native-thinking.github.io/litefuse-ops-dashboard/)**

---

## 这是什么

一个把「平台运营指标」从散落的 dashboard 里抽出来、按管理者视角重新组织的独立前端项目。

回答四个问题：

1. **有多少人在用** — 用户数、活跃度、项目数
2. **用得好不好** — 质量评分、幻觉率、拒绝率、用户反馈
3. **花了多少钱** — 单任务成本、预算消耗、成本热点
4. **稳不稳** — 成功率、延迟分位数、错误分类、SLO 燃烧

指标体系参考了 2026 年行业实践（Omdena 六层监控金字塔、Scaler 四大指标带、ByteLedger 的 cost-per-task 主张、ExecViva 的平台自身 KPI）。

> ⚠️ 当前为 **Mock 数据驱动**，所有指标为演示用模拟值，数据层集中在 `src/data/mock.js`，替换为真实 API 即可对接后端。

---

## 页面一览

| 页面 | 路由 | 核心内容 |
|---|---|---|
| **运营总览** | `/` | 8 个 KPI 卡片 + Trace/Cost/质量/延迟 4 组趋势 + 项目排行 + 系统健康 |
| **质量监控** | `/quality` | 日均质量分、评估通过率、幻觉率、用户反馈率、拒绝率 + 30 天评分趋势 + 回归看板 + 按功能对比 |
| **成本效率** | `/cost` | 单任务成本（按功能分组）+ 预算消耗进度 + 30 天 Cost 趋势 + 成本排行 + 优化建议 |
| **可靠性** | `/reliability` | 成功率、P50/P95/P99、错误分类、重试率、缓存命中率、SLO 错误预算燃烧 |
| **业务影响** | `/business` | 任务完成率、人工接管率、Token-价值比、ROI 分功能拆解、事故追踪（MTTD/MTTR） |
| **用户运营** | `/users` | 用户列表（含人均 Trace/Cost）+ 用户增长趋势 + 用户排行 |
| **项目运营** | `/projects` | 项目列表 + 增长趋势 + 项目排行 |
| **模型用量** | `/models` | 模型分布 + 调用/Cost 趋势 + 质量与性价比对比 |
| **组织概览** | `/orgs` | 组织列表 + 增长趋势 + 组织排行 |

---

## 技术栈

- **Next.js 14**（Pages Router）+ React 18
- **Tailwind CSS 3** — 样式（`src/styles/globals.css` 里定义了 CSS 变量主题）
- **Chart.js 4** + react-chartjs-2 — 图表
- **静态导出** — `output: "export"`，纯静态、可直接托管

---

## 本地开发

```bash
# 安装依赖
npm install

# 开发模式（http://localhost:3100）
npm run dev

# 构建静态产物到 out/
npm run build
```

> 端口固定 3100，避免和本机其它服务冲突。

### 目录结构

```
src/
├── components/
│   ├── Layout.js        # 侧边栏导航 + 页面外壳
│   ├── UI.js            # 通用组件：KPI 卡片、数据表格、健康面板、周期切换
│   └── Charts.js        # BarChart / LineChart 封装（Chart.js）
├── data/
│   ├── mock.js          # 全部 Mock 数据（对接后端时替换此处）
│   └── nav.js           # 侧边栏菜单配置
├── pages/               # 9 个页面，文件名即路由
└── styles/globals.css   # 全局样式 + CSS 变量
```

---

## 部署

推送到 `main` 分支即自动触发 GitHub Actions 部署到 GitHub Pages。

工作流：`.github/workflows/deploy.yml`
1. `npm ci` + `next build` → 产出 `out/`
2. `actions/upload-pages-artifact` 上传
3. `actions/deploy-pages` 发布

### 关于 basePath

`next.config.js` 里配置了：

```js
basePath: "/litefuse-ops-dashboard",
assetPrefix: "/litefuse-ops-dashboard/",
```

因为 Pages 部署在仓库子路径下，静态资源路径需要带上仓库名前缀。**如果 fork 到别的仓库或改名部署，需要同步修改这两个值**（或者直接删掉，让站点跑在域名根路径）。

---

## 后续规划

当前只做了前端 + Mock。接真实数据需要：

- **数据层** — 把 `src/data/mock.js` 换成 API 调用（建议 tRPC / REST）
- **权限控制** — 平台级运营数据需要 `admin:read` scope，sys 用户可见全部组织
- **时间维度** — 日/周/月的聚合粒度切换已做出 UI，数据需后端配合
- **告警** — 成本异常（>2× 基线）、质量回归（评分环比 -10%）、延迟超标、预算消耗 >80%

---

## License

MIT
