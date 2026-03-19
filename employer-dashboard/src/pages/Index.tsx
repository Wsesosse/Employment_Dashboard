import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Search, Bell } from "lucide-react";
import EmployerSidebar from "@/components/dashboard/EmployerSidebar";
import SummaryCards from "@/components/dashboard/SummaryCards";
import JobPostsTable from "@/components/dashboard/JobPostsTable";
import ApplicantsTable from "@/components/dashboard/ApplicantsTable";
import OngoingJobs from "@/components/dashboard/OngoingJobs";
import ApplicantsChart from "@/components/dashboard/ApplicantsChart";
import NotificationsCard from "@/components/dashboard/NotificationsCard";
import EmployerProfile from "@/components/dashboard/EmployerProfile";
import ReportsView from "@/components/dashboard/ReportsView";
import CompletedJobs from "@/components/dashboard/CompletedJobs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const menuTitles: Record<string, string> = {
  dashboard: "Dashboard",
  jobposts: "Job Posts",
  applicants: "Applicants",
  ongoing: "Ongoing Jobs",
  completed: "Completed Jobs",
  reports: "Reports",
  profile: "Company Profile",
};

const Index = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <EmployerSidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
        <div className="flex-1 flex flex-col">
          {/* Top bar */}
          <header className="h-14 flex items-center justify-between border-b border-border bg-card px-4">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <h1 className="font-display font-semibold text-foreground">
                {menuTitles[activeMenu] || "Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="h-9 w-64 rounded-lg bg-secondary pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground border-none outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button className="relative rounded-lg p-2 hover:bg-accent transition-colors">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
              </button>
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xs font-medium text-primary-foreground">TC</span>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-3 sm:p-6 overflow-auto">
            {activeMenu === "dashboard" && <DashboardView />}
            {activeMenu === "jobposts" && <JobPostsTable />}
            {activeMenu === "applicants" && <ApplicantsTable />}
            {activeMenu === "ongoing" && <OngoingJobs />}
            {activeMenu === "completed" && <CompletedJobs />}
            {activeMenu === "reports" && <ReportsView />}
            {activeMenu === "profile" && <EmployerProfile />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

const DashboardView = () => (
  <div className="space-y-6 max-w-7xl">
    {/* Summary Cards */}
    <SummaryCards />

    {/* Tabs: Job Posts / Applicants / Ongoing */}
    <Tabs defaultValue="jobposts" className="w-full">
      <TabsList className="w-full flex overflow-x-auto">
        <TabsTrigger value="jobposts" className="flex-1 text-xs sm:text-sm">Job Posts</TabsTrigger>
        <TabsTrigger value="applicants" className="flex-1 text-xs sm:text-sm">Applicants</TabsTrigger>
        <TabsTrigger value="ongoing" className="flex-1 text-xs sm:text-sm">Ongoing</TabsTrigger>
        <TabsTrigger value="completed" className="flex-1 text-xs sm:text-sm">Completed</TabsTrigger>
      </TabsList>
      <TabsContent value="jobposts">
        <JobPostsTable />
      </TabsContent>
      <TabsContent value="applicants">
        <ApplicantsTable />
      </TabsContent>
      <TabsContent value="ongoing">
        <OngoingJobs />
      </TabsContent>
      <TabsContent value="completed">
        <CompletedJobs />
      </TabsContent>
    </Tabs>

    {/* Chart + Notifications */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <ApplicantsChart />
      </div>
      <NotificationsCard />
    </div>
  </div>
);

export default Index;
