import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { fetchJson } from "@/lib/api";

type ReportsResponse = {
  monthly: { month: string; jobposts: number; hires: number }[];
  job_types: { job_type: string; posts: number }[];
};

const COLORS = ["hsl(239 84% 67%)", "hsl(160 84% 39%)", "hsl(38 92% 50%)", "hsl(220 9% 46%)"];

const ReportsView = () => {
  const { data, isLoading, error } = useQuery<ReportsResponse>({
    queryKey: ["reports"],
    queryFn: () => fetchJson<ReportsResponse>("/api/employer/reports"),
  });

  const monthlyData = data?.monthly || [];
  const jobTypeData = data?.job_types?.map((j) => ({ name: j.job_type, value: j.posts })) || [];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Monthly hiring */}
        <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
          <h3 className="font-display font-semibold text-card-foreground mb-4 text-sm sm:text-base">Monthly Hiring & Posts</h3>
          {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
          {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
          {!isLoading && !error && monthlyData.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}
          {!isLoading && !error && monthlyData.length > 0 && (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
                <XAxis dataKey="month" tick={{ fill: "hsl(220 9% 46%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(220 9% 46%)", fontSize: 11 }} width={30} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0 0% 100%)",
                    border: "1px solid hsl(220 13% 91%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="jobposts" fill="hsl(239 84% 67%)" radius={[4, 4, 0, 0]} name="Job Posts" />
                <Bar dataKey="hires" fill="hsl(160 84% 39%)" radius={[4, 4, 0, 0]} name="Hires" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Job type distribution */}
        <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
          <h3 className="font-display font-semibold text-card-foreground mb-4 text-sm sm:text-base">Job Type Distribution</h3>
          {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
          {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
          {!isLoading && !error && jobTypeData.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}
          {!isLoading && !error && jobTypeData.length > 0 && (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={jobTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {jobTypeData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
