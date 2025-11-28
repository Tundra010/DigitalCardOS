import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { auth } from "@clerk/nextjs/server";

export default async function TeamAnalytics() {
  const { userId } = auth();
  if (!userId) return <div className="p-10">Unauthorized</div>;

  const { data: profile } = await supabaseAdmin.from("profiles").select("org_id").eq("clerk_id", userId).single();
  const orgId = profile?.org_id;
  if (!orgId) return <div className="p-10">No organization found.</div>;

  const { data: leaderboard } = await supabaseAdmin.rpc("team_performance", { org_id_input: orgId });

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold mb-6">Top Performing Team Members</h1>
      <div className="overflow-auto">
        <table className="min-w-full border border-slate-200 bg-white rounded-xl overflow-hidden">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-right">Views</th>
              <th className="p-3 text-right">Clicks</th>
              <th className="p-3 text-right">CTR %</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard?.map((row: any, idx: number) => (
              <tr key={idx} className="border-t">
                <td className="p-3 text-left font-medium">{row.name}</td>
                <td className="p-3 text-right">{row.views}</td>
                <td className="p-3 text-right">{row.clicks}</td>
                <td className="p-3 text-right">{Number(row.ctr || 0).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
