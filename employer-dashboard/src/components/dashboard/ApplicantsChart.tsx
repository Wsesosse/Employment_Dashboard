import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchJson } from "@/lib/api";

type SignupRow = { signup_date: string; total: number };

const ApplicantsChart = () => {
  const { data, isLoading, error } = useQuery<SignupRow[]>({
    queryKey: ["users-by-date"],
    queryFn: () => fetchJson<SignupRow[]>("/dashboard/users/by-date"),
  });

  const chartData =
    data?.map((d) => ({
      day: d.signup_date,
      applicants: Number(d.total) || 0,
    })) || [];

  return (
    <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-4">Signups by Date</h3>
      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && !isLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
      {!isLoading && !error && (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
            <XAxis dataKey="day" tick={{ fill: "hsl(220 9% 46%)", fontSize: 12 }} />
            <YAxis tick={{ fill: "hsl(220 9% 46%)", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(220 13% 91%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="applicants" fill="hsl(239 84% 67%)" radius={[4, 4, 0, 0]} name="Signups" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ApplicantsChart;
