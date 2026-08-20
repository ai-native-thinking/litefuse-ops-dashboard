import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { navItems } from "../data/nav";

export default function Layout({ children, title }) {
  const router = useRouter();
  const activeKey = router.pathname.split("/").pop() || "overview";

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Head>
        <title>{title ? `${title} · Litefuse Ops` : "Litefuse 运营后台"}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <aside style={{
        width: 220,
        background: "var(--bg-primary)",
        borderRight: "1px solid var(--border)",
        padding: "16px 12px",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}>
        <div style={{ padding: "0 12px 20px", fontWeight: 600, fontSize: 16, color: "var(--text-primary)" }}>
          Litefuse Ops
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.key === "overview" ? "/" : `/${item.key}`}
              className={`sidebar-link ${activeKey === item.key ? "active" : ""}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div style={{ marginTop: 24, padding: "8px 12px", fontSize: 11, color: "var(--text-tertiary)" }}>
          平台管理员视图 · v2.0
        </div>
      </aside>

      <main style={{ flex: 1, padding: 24, maxWidth: 1200, overflowX: "hidden" }}>
        {children}
      </main>
    </div>
  );
}
