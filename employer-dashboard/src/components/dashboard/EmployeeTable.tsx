import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type JobSeeker = {
  job_seeker_id: number;
  gender: string;
  birth_date: string | null;
  province: string | null;
  applications: number;
  first_applied: string | null;
};

const EmployeeTable = () => {
  const { data, isLoading, error } = useQuery<JobSeeker[]>({
    queryKey: ["jobseekers"],
    queryFn: () => fetchJson<JobSeeker[]>("/api/employer/jobseekers"),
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
                <th className="text-left py-2 text-muted-foreground font-medium">Gender</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Province</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Applications</th>
                <th className="text-left py-2 text-muted-foreground font-medium">First Applied</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.job_seeker_id} className="border-b border-border last:border-0">
                  <td className="py-3 text-card-foreground font-medium">#{r.job_seeker_id}</td>
                  <td className="py-3 text-muted-foreground">{r.gender}</td>
                  <td className="py-3 text-muted-foreground">{r.province || "-"}</td>
                  <td className="py-3 text-muted-foreground">{r.applications}</td>
                  <td className="py-3 text-muted-foreground">{r.first_applied || "-"}</td>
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
