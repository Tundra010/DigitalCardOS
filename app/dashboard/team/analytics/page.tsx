import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { auth } from "@clerk/nextjs/server";

export default async function TeamAnalyticsPage() {
  const { userId } = auth();
  if (!userId) return <div>Unauthorized</div>;

  const { data: profile } = await supabaseAdmin.from("profiles").select("org_id").eq("clerk_id", userId).single();

  const orgId = profile?.org_id;
  if (!orgId) return <div>No organization.</div>;

  const { data: rows } = await supabaseAdmin.rpc("org_team_analytics", {
    org_id_input: orgId,
  });

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold mb-4">Team Analytics</h1>
      <table className="w-full border-collapse bg-white rounded-xl shadow-sm">
        <thead>
          <tr className="bg-gray-50">
            <th className="p-3 text-left">Member</th>
            <th className="p-3">Views</th>
            <th className="p-3">Clicks</th>
            <th className="p-3">Saves</th>
          </tr>
        </thead>
        <tbody>
          {rows?.map((row: any) => (
            <tr key={row.user_id} className="border-t">
              <td className="p-3 text-left">{row.member_name}</td>
              <td className="p-3 text-center">{row.total_views}</td>
              <td className="p-3 text-center">{row.total_clicks}</td>
              <td className="p-3 text-center">{row.total_saves}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
