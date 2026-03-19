import { useQuery } from "@tanstack/react-query";
import { Progress } from "@/components/ui/progress";
import { fetchJson } from "@/lib/api";

type StatusRow = { status: string; total: string; approval_status?: string; posts_count?: number; share?: number };

const OngoingJobs = () => {
  const { data, isLoading, error } = useQuery<StatusRow[]>({
    queryKey: ["jobs-by-status"],
    queryFn: () => fetchJson<StatusRow[]>("/dashboard/jobs/by-approval-status"),
  });

  const rows =
    data?.map((row) => {
      const status = row.approval_status || row.status || "Unknown";
      const total = Number(row.total || row.posts_count || 0);
      return { status, total };
    }) || [];

  const totalAll = rows.reduce((sum, r) => sum + r.total, 0) || 1;

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-4">Jobs by Approval Status</h3>

      {isLoading && <p className="text-muted-foreground text-sm">Loading…</p>}
      {error && !isLoading && <p className="text-destructive text-sm">โหลดข้อมูลไม่สำเร็จ</p>}

      {!isLoading && !error && rows.length === 0 && (
        <p className="text-muted-foreground text-sm">No data available</p>
      )}

      {!isLoading && !error && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((row) => {
            const percent = Math.round((row.total / totalAll) * 100);
            return (
              <div key={row.status} className="rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-card-foreground capitalize">{row.status.toLowerCase()}</p>
                  <span className="text-sm text-muted-foreground">{row.total} jobs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={percent} className="h-2 flex-1" />
                  <span className="text-xs text-muted-foreground w-10 text-right">{percent}%</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OngoingJobs;
