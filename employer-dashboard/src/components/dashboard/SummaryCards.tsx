import { FileText, Users, Briefcase, CheckCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

type Overview = {
  total_jobposts: number;
  total_applications: number;
  unique_applicants: number;
  total_employments: number;
  conversion_rate: number;
  total_jobseekers: number;
  new_jobseekers_in_range: number;
};

const SummaryCards = () => {
  const { data, isLoading, error } = useQuery<Overview>({
    queryKey: ["overview"],
    queryFn: () => fetchJson<Overview>("/dashboard/overview"),
  });

  const cards = [
    { title: "Active Jobs", value: data?.total_jobposts ?? "–", icon: FileText, desc: "ทั้งหมดในระบบ" },
    { title: "Total Applicants", value: data?.total_applications ?? "–", icon: Users, desc: "ใบสมัครทั้งหมด" },
    { title: "In Progress", value: data?.unique_applicants ?? "–", icon: Briefcase, desc: "ผู้สมัครไม่ซ้ำ" },
    { title: "Completed", value: data?.total_employments ?? "–", icon: CheckCircle, desc: "การจ้างงานสำเร็จ" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
