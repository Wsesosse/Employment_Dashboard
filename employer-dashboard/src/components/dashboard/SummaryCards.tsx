import { FileText, Users, Briefcase, CheckCircle, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type Kpis = {
  active_jobs: number;
  total_applications: number;
  workers_hired: number;
  completed_jobs: number;
  open_positions: number;
};

const SummaryCards = () => {
  const { data, isLoading, error } = useQuery<Kpis>({
    queryKey: ["employer-kpis"],
    queryFn: () => fetchJson<Kpis>("/api/employer/kpis"),
  });

  const cards = [
    { title: "Active Jobs", value: data?.active_jobs ?? "–", icon: FileText, desc: "อนุมัติแล้ว" },
    { title: "Total Applications", value: data?.total_applications ?? "–", icon: Users, desc: "ใบสมัครทั้งหมด" },
    { title: "Workers Hired", value: data?.workers_hired ?? "–", icon: Briefcase, desc: "จ้างแล้ว" },
    { title: "Completed Jobs", value: data?.completed_jobs ?? "–", icon: CheckCircle, desc: "เสร็จสมบูรณ์" },
    { title: "Open Positions", value: data?.open_positions ?? "–", icon: Target, desc: "อัตราที่เหลือ" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <div key={card.title} className="rounded-lg bg-card p-5 shadow-sm border border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
            <div className="rounded-lg p-2 bg-primary/10 text-primary">
              <card.icon className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-2xl font-display font-semibold text-card-foreground">
            {isLoading ? "…" : card.value}
          </p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">
            {error ? "โหลดข้อมูลไม่สำเร็จ" : card.desc}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
