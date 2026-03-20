import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { CalendarDays, Banknote, Users } from "lucide-react";
import { fetchJson } from "@/lib/api";

type TimelineRow = {
  jobpost_id: string;
  job_type: string;
  employment_count: number;
  earliest_start: string;
  latest_end: string;
  total_agreed_wage: number;
  employment_status: string;
};

type Summary = {
  overall_start: string;
  overall_end: string;
  grand_total_wage: number;
  total_employments: number;
};

type TimelineResponse = {
  timeline: TimelineRow[];
  summary: Summary;
};

const COLORS = [
  "hsl(239 84% 67%)",
  "hsl(330 81% 60%)",
  "hsl(142 71% 45%)",
  "hsl(38 92% 50%)",
  "hsl(199 89% 48%)",
  "hsl(262 83% 58%)",
  "hsl(25 95% 53%)",
  "hsl(174 72% 40%)",
  "hsl(346 77% 50%)",
  "hsl(217 91% 60%)",
  "hsl(47 96% 53%)",
  "hsl(280 67% 50%)",
];

const EmploymentsTab = () => {
  const { data, isLoading, error } = useQuery<TimelineResponse>({
    queryKey: ["employment-timeline"],
    queryFn: () => fetchJson<TimelineResponse>("/api/employer/employment-timeline"),
  });

  // Aggregate timeline data by jobpost (merge Active/Inactive statuses)
  const aggregated = (() => {
    if (!data?.timeline) return [];
    const map = new Map<string, {
      jobpost_id: string;
      job_type: string;
      total_agreed_wage: number;
      employment_count: number;
      earliest_start: string;
      latest_end: string;
    }>();
    for (const row of data.timeline) {
      const existing = map.get(row.jobpost_id);
      if (existing) {
        existing.total_agreed_wage += row.total_agreed_wage;
        existing.employment_count += row.employment_count;
        if (row.earliest_start < existing.earliest_start) existing.earliest_start = row.earliest_start;
        if (row.latest_end > existing.latest_end) existing.latest_end = row.latest_end;
      } else {
        map.set(row.jobpost_id, {
          jobpost_id: row.jobpost_id,
          job_type: row.job_type,
          total_agreed_wage: row.total_agreed_wage,
          employment_count: row.employment_count,
          earliest_start: row.earliest_start,
          latest_end: row.latest_end,
        });
      }
    }
    return Array.from(map.values());
  })();

  const chartData = aggregated.map((r) => ({
    name: `${r.job_type}\n(${r.jobpost_id})`,
    wage: r.total_agreed_wage,
    count: r.employment_count,
    start: r.earliest_start,
    end: r.latest_end,
  }));

  const summary = data?.summary;

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg bg-card p-4 shadow-sm border border-border flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <CalendarDays className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date Range</p>
              <p className="font-semibold text-card-foreground text-sm">
                {summary.overall_start} — {summary.overall_end}
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-card p-4 shadow-sm border border-border flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Banknote className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Agreed Wage</p>
              <p className="font-semibold text-card-foreground text-sm">
                ฿{summary.grand_total_wage.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-card p-4 shadow-sm border border-border flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Employments</p>
              <p className="font-semibold text-card-foreground text-sm">
                {summary.total_employments}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quartile Bar Chart */}
      <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
        <h3 className="font-display font-semibold text-card-foreground mb-4">
          Agreed Wage by Jobpost
        </h3>
        {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
        {!isLoading && !error && chartData.length === 0 && (
          <p className="text-sm text-muted-foreground">No employments data</p>
        )}
        {!isLoading && !error && chartData.length > 0 && (
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "hsl(220 9% 46%)", fontSize: 11 }}
                  interval={0}
                  angle={-30}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  tick={{ fill: "hsl(220 9% 46%)", fontSize: 12 }}
                  label={{
                    value: "Agreed Wage (฿)",
                    angle: -90,
                    position: "insideLeft",
                    style: { fill: "hsl(220 9% 46%)", fontSize: 12 },
                  }}
                />
                <Tooltip
                  formatter={(value: number) => [`฿${value.toFixed(2)}`, "Total Agreed Wage"]}
                  labelFormatter={(label: string) => label.replace("\n", " ")}
                />
                <Bar dataKey="wage" radius={[6, 6, 0, 0]} name="Agreed Wage">
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Details Table */}
      <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
        <h3 className="font-display font-semibold text-card-foreground mb-3">Employment Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">Jobpost</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Type</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Employments</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Start</th>
                <th className="text-left py-2 text-muted-foreground font-medium">End</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Agreed Wage</th>
              </tr>
            </thead>
            <tbody>
              {aggregated.map((r) => (
                <tr key={r.jobpost_id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="py-3 font-medium text-card-foreground">{r.jobpost_id}</td>
                  <td className="py-3 text-muted-foreground">{r.job_type}</td>
                  <td className="py-3 text-right text-muted-foreground">{r.employment_count}</td>
                  <td className="py-3 text-muted-foreground">{r.earliest_start}</td>
                  <td className="py-3 text-muted-foreground">{r.latest_end}</td>
                  <td className="py-3 text-right font-medium text-card-foreground">฿{r.total_agreed_wage.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmploymentsTab;
