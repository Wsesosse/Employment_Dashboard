import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type Worker = {
  employment_id: number;
  job_seeker_id: number;
  title: string;
  province: string | null;
  applied_at: string | null;
};

const EmployeeTable = () => {
  const { data, isLoading, error } = useQuery<Worker[]>({
    queryKey: ["active-workers"],
    queryFn: () => fetchJson<Worker[]>("/api/employer/active-workers"),
  });

  const rows = data || [];

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-card-foreground">Job Seekers</h3>
        <span className="text-xs text-muted-foreground">{rows.length} records</span>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && rows.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}

      {!isLoading && !error && rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">Seeker ID</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Job</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Province</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Applied</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.job_seeker_id} className="border-b border-border last:border-0">
                  <td className="py-3 text-card-foreground font-medium">#{r.job_seeker_id}</td>
                  <td className="py-3 text-muted-foreground">{r.title}</td>
                  <td className="py-3 text-muted-foreground">{r.province || "-"}</td>
                  <td className="py-3 text-muted-foreground">{r.applied_at || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
