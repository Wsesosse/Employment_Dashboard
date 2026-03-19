import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type Activity = {
  ts: string;
  kind: string;
  ref_id: number;
  title: string;
  status: string;
};

const RecentActivity = () => {
  const { data, isLoading, error } = useQuery<Activity[]>({
    queryKey: ["recent-activity"],
    queryFn: () => fetchJson<Activity[]>("/api/employer/recent-activity"),
  });

  const items = data || [];

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-card-foreground">Recent Activity</h3>
        <span className="text-xs text-muted-foreground">{items.length} items</span>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && items.length === 0 && <p className="text-sm text-muted-foreground">No recent activity</p>}

      {!isLoading && !error && items.length > 0 && (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={`${item.kind}-${item.ref_id}`} className="flex items-start justify-between border-b border-border pb-2 last:border-0 last:pb-0">
              <div>
                <p className="text-sm font-medium text-card-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground capitalize">{item.kind} · {item.status}</p>
              </div>
              <span className="text-xs text-muted-foreground">{item.ts?.slice(0, 10)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
