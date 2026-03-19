import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type ScheduleItem = {
  day: string;
  applications: number;
};

const MySchedule = () => {
  const { data, isLoading, error } = useQuery<ScheduleItem[]>({
    queryKey: ["applicants-daily"],
    queryFn: () => fetchJson<ScheduleItem[]>("/api/employer/applicants/daily"),
  });

  const items = data || [];

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-card-foreground">Applications Last 7 Days</h3>
        <span className="text-xs text-muted-foreground">{items.length} days</span>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && items.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}

      {!isLoading && !error && items.length > 0 && (
        <div className="space-y-2">
          {items.map((d) => (
            <div key={d.day} className="flex items-center justify-between text-sm">
              <span className="text-card-foreground">{d.day}</span>
              <span className="text-muted-foreground">{d.applications} applications</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MySchedule;
