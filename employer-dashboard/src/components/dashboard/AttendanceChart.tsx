import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchJson } from "@/lib/api";

type Daily = { day: string; applications: number };

const AttendanceChart = () => {
  const { data, isLoading, error } = useQuery<Daily[]>({
    queryKey: ["applicants-daily"],
    queryFn: () => fetchJson<Daily[]>("/api/employer/applicants/daily"),
  });

  const chartData = data || [];

  return (
    <div className="rounded-lg bg-card p-4 sm:p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-3">Applications by Day</h3>
      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && chartData.length === 0 && <p className="text-sm text-muted-foreground">No data</p>}
      {!isLoading && !error && chartData.length > 0 && (
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
              <XAxis dataKey="day" tick={{ fill: "hsl(220 9% 46%)", fontSize: 12 }} />
              <YAxis tick={{ fill: "hsl(220 9% 46%)", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="applications" name="Applications" fill="hsl(239 84% 67%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default AttendanceChart;
