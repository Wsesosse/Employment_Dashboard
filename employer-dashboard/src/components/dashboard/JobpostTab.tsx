import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { CheckCircle, XCircle, Eye, Search } from "lucide-react";
import { fetchJson } from "@/lib/api";

type JobpostSummary = {
  jobpost_id: string;
  job_type: string;
  applicant_count: number;
  total_agreed_wage: number;
};

type ApplicantRow = {
  job_application_id: number;
  job_seeker_id: number;
  jobpost_id: string;
  job_title: string;
  applied_at: string;
  province: string;
};

const COLORS = [
  "hsl(239 84% 67%)",   // indigo
  "hsl(330 81% 60%)",   // pink
  "hsl(142 71% 45%)",   // green
  "hsl(38 92% 50%)",    // amber
  "hsl(199 89% 48%)",   // sky
  "hsl(262 83% 58%)",   // violet
  "hsl(25 95% 53%)",    // orange
  "hsl(174 72% 40%)",   // teal
  "hsl(346 77% 50%)",   // rose
  "hsl(217 91% 60%)",   // blue
  "hsl(47 96% 53%)",    // yellow
  "hsl(280 67% 50%)",   // purple
];

const JobpostTab = () => {
  const [selectedJobpost, setSelectedJobpost] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Fetch jobpost summary for pie chart
  const { data: summaryData, isLoading: summaryLoading, error: summaryError } = useQuery<JobpostSummary[]>({
    queryKey: ["jobpost-summary"],
    queryFn: () => fetchJson<JobpostSummary[]>("/api/employer/jobpost-summary"),
  });

  // Fetch applicants filtered by jobpost
  const applicantPath = selectedJobpost === "all"
    ? "/api/employer/recent-applications"
    : `/api/employer/recent-applications?jobpost_id=${selectedJobpost}`;

  const { data: applicantsData, isLoading: appLoading, error: appError } = useQuery<ApplicantRow[]>({
    queryKey: ["employer-applicants", selectedJobpost],
    queryFn: () => fetchJson<ApplicantRow[]>(applicantPath),
  });

  const pieData = (summaryData || []).map((s) => ({
    name: `${s.job_type} (${s.jobpost_id})`,
    value: s.total_agreed_wage,
    jobpost_id: s.jobpost_id,
    applicant_count: s.applicant_count,
  }));

  const filtered = (applicantsData || []).filter((a) => {
    const term = search.toLowerCase();
    return (
      (a.job_title || "").toLowerCase().includes(term) ||
      String(a.job_seeker_id).includes(term)
    );
  });

  const handlePieClick = (_: unknown, index: number) => {
    if (pieData[index]) {
      setSelectedJobpost(pieData[index].jobpost_id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pie Chart */}
      <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
        <h3 className="font-display font-semibold text-card-foreground mb-4">
          Agreed Wage by Jobpost
        </h3>
        {summaryLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {summaryError && !summaryLoading && <p className="text-sm text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
        {!summaryLoading && !summaryError && pieData.length === 0 && (
          <p className="text-sm text-muted-foreground">No data</p>
        )}
        {!summaryLoading && !summaryError && pieData.length > 0 && (
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  dataKey="value"
                  onClick={handlePieClick}
                  style={{ cursor: "pointer" }}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      opacity={
                        selectedJobpost === "all" || selectedJobpost === pieData[index].jobpost_id
                          ? 1
                          : 0.3
                      }
                      stroke={
                        selectedJobpost === pieData[index]?.jobpost_id
                          ? "hsl(0 0% 0%)"
                          : "hsl(0 0% 100%)"
                      }
                      strokeWidth={selectedJobpost === pieData[index]?.jobpost_id ? 3 : 1}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, _name: string, props: { payload: { applicant_count: number } }) => [
                    `฿${value.toFixed(2)} (${props.payload.applicant_count} applicants)`,
                    "Agreed Wage",
                  ]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Filter */}
      <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <select
            value={selectedJobpost}
            onChange={(e) => setSelectedJobpost(e.target.value)}
            className="h-9 rounded-lg bg-secondary px-3 text-sm text-foreground border-none outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="all">All Jobposts</option>
            {(summaryData || []).map((s) => (
              <option key={s.jobpost_id} value={s.jobpost_id}>
                {s.jobpost_id} — {s.job_type} (฿{s.total_agreed_wage.toFixed(2)})
              </option>
            ))}
          </select>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search seeker ID or job..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg bg-secondary pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground border-none outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Applicants Table */}
        <h3 className="font-display font-semibold text-card-foreground mb-3">
          Applicants {selectedJobpost !== "all" ? `— ${selectedJobpost}` : "— All"}
        </h3>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">Seeker ID</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Applied For</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Province</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Applied</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appLoading && (
                <tr><td colSpan={5} className="py-6 text-center text-muted-foreground">Loading…</td></tr>
              )}
              {appError && !appLoading && (
                <tr><td colSpan={5} className="py-6 text-center text-destructive">โหลดข้อมูลไม่สำเร็จ</td></tr>
              )}
              {!appLoading && !appError && filtered.map((a) => (
                <tr key={a.job_application_id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="py-3 font-medium text-card-foreground">#{a.job_seeker_id}</td>
                  <td className="py-3 text-muted-foreground">{a.job_title}</td>
                  <td className="py-3 text-muted-foreground">{a.province}</td>
                  <td className="py-3 text-muted-foreground">{a.applied_at}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-md hover:bg-accent transition-colors" title="View Profile">
                        <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-success/10 transition-colors" title="Accept">
                        <CheckCircle className="h-3.5 w-3.5 text-success" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-destructive/10 transition-colors" title="Reject">
                        <XCircle className="h-3.5 w-3.5 text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!appLoading && !appError && filtered.length === 0 && (
                <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">No applicants found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden space-y-3">
          {appLoading && <p className="text-center text-muted-foreground">Loading…</p>}
          {appError && !appLoading && <p className="text-center text-destructive">โหลดข้อมูลไม่สำเร็จ</p>}
          {!appLoading && !appError && filtered.map((a) => (
            <div key={a.job_application_id} className="rounded-lg border border-border p-4 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Seeker #{a.job_seeker_id}</p>
                  <p className="text-xs text-muted-foreground">{a.job_title}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{a.province}</span>
                <span className="text-muted-foreground">{a.applied_at}</span>
              </div>
              <div className="flex gap-2 pt-1">
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-secondary text-xs text-muted-foreground hover:bg-accent transition-colors">
                  <Eye className="h-3.5 w-3.5" /> View
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-success/10 text-xs text-success hover:bg-success/20 transition-colors">
                  <CheckCircle className="h-3.5 w-3.5" /> Accept
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-destructive/10 text-xs text-destructive hover:bg-destructive/20 transition-colors">
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
              </div>
            </div>
          ))}
          {!appLoading && !appError && filtered.length === 0 && (
            <p className="py-8 text-center text-muted-foreground">No applicants found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobpostTab;
