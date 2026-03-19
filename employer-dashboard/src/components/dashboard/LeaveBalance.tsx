import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type StatusRow = { status: string; total: number };

const LeaveBalance = () => {
  const { data, isLoading, error } = useQuery<StatusRow[]>({
    queryKey: ["jobs-by-status"],
    queryFn: () => fetchJson<StatusRow[]>("/dashboard/jobs/by-approval-status"),
  });

  const rows = data || [];
  const total = rows.reduce((sum, r) => sum + Number(r.total || 0), 0) || 1;

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-3">Job Status Mix</h3>
      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && rows.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}
      {!isLoading && !error && rows.length > 0 && (
        <div className="space-y-2 text-sm">
          {rows.map((r) => {
            const pct = Math.round((Number(r.total) / total) * 100);
            return (
              <div key={r.status} className="flex items-center justify-between">
                <span className="text-card-foreground capitalize">{r.status?.toLowerCase()}</span>
                <span className="text-muted-foreground">{r.total} · {pct}%</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LeaveBalance;
