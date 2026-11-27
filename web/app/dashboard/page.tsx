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

  return (
    <>
      <h1>Dashboard</h1>
      <h2>Scans by verdict</h2>
      <table><tbody>
        {Object.entries(tally).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
        {!Object.keys(tally).length && <tr><td>No scans yet. Verify a batch to start.</td></tr>}
      </tbody></table>
      <h2>Latest alerts</h2>
      <table><tbody>
        {(alerts.data ?? []).map((a) => <tr key={a.url}><td><a href={a.url}>{a.title}</a></td><td>{a.source}</td></tr>)}
      </tbody></table>
      <h2>Latest reports</h2>
      <table><tbody>
        {(reports.data ?? []).map((r, i) => <tr key={i}><td>{r.product}</td><td>{r.location}</td></tr>)}
        {!(reports.data ?? []).length && <tr><td>No reports yet.</td></tr>}
      </tbody></table>
    </>
  );
}
