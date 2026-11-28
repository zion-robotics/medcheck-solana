import { db } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const s = db();
  const [scans, alerts, reports] = await Promise.all([
    s.from("scans").select("status").order("created_at", { ascending: false }).limit(500),
    s.from("alerts").select("title,url,source").order("scraped_at", { ascending: false }).limit(8),
    s.from("reports").select("product,location,created_at").order("created_at", { ascending: false }).limit(8),
  ]);
  const tally: Record<string, number> = {};
  (scans.data ?? []).forEach((r) => (tally[r.status] = (tally[r.status] || 0) + 1));
  const total = Object.values(tally).reduce((sum, value) => sum + value, 0);
  const genuine = tally.genuine ?? 0;
  const attention = (tally.recalled ?? 0) + (tally.expired ?? 0) + (tally.flagged ?? 0);

  return <div className="page-shell">
    <div className="dashboard-head"><div><div className="eyebrow">Safety overview</div><h1>Community dashboard</h1><p>A live look at verified batches and community updates.</p></div><span className="status-pill">Data connected</span></div>
    <div className="dashboard-grid">
      <section className="dash-card" aria-labelledby="scan-summary">
        <div className="dash-card-header"><h2 id="scan-summary">Batch checks</h2><span className="section-count">All time</span></div>
        <div className="metric-row"><div className="metric"><strong>{total}</strong><span>Total scans</span></div><div className="metric"><strong>{genuine}</strong><span>Verified genuine</span></div><div className="metric"><strong>{attention}</strong><span>Need attention</span></div></div>
      </section>
      <section className="dash-card" aria-labelledby="verdict-summary">
        <div className="dash-card-header"><h2 id="verdict-summary">Checks by verdict</h2><span className="section-count">Latest 500</span></div>
        <ul className="data-list">{Object.entries(tally).map(([status, count]) => <li key={status}><span>{status.charAt(0).toUpperCase() + status.slice(1)}</span><strong>{count}</strong></li>)}{!total && <li className="empty">No scans yet. Verify a batch to see the first result.</li>}</ul>
      </section>
      <section className="dash-card" aria-labelledby="alerts-title">
        <div className="dash-card-header"><h2 id="alerts-title">Latest safety alerts</h2><span className="section-count">{alerts.data?.length ?? 0} updates</span></div>
        <ul className="data-list">{(alerts.data ?? []).map((a) => <li key={a.url}><a href={a.url} target="_blank" rel="noreferrer">{a.title}</a><span>{a.source}</span></li>)}{!(alerts.data ?? []).length && <li className="empty">No safety alerts to show right now.</li>}</ul>
      </section>
      <section className="dash-card" aria-labelledby="reports-title">
        <div className="dash-card-header"><h2 id="reports-title">Community reports</h2><span className="section-count">{reports.data?.length ?? 0} recent</span></div>
        <ul className="data-list">{(reports.data ?? []).map((r, i) => <li key={`${r.created_at}-${i}`}><span>{r.product || "Medicine report"}</span><span>{r.location || "Location not shared"}</span></li>)}{!(reports.data ?? []).length && <li className="empty">No community reports yet.</li>}</ul>
      </section>
    </div>
  </div>;
}
