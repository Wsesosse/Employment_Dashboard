import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import EmployerSidebar from "@/components/dashboard/EmployerSidebar";
import SummaryCards from "@/components/dashboard/SummaryCards";
import JobpostTab from "@/components/dashboard/JobpostTab";
import EmploymentsTab from "@/components/dashboard/EmploymentsTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <EmployerSidebar activeMenu="dashboard" onMenuChange={() => { }} />
        <div className="flex-1 flex flex-col">
          {/* Top bar */}
          <header className="h-14 flex items-center justify-between border-b border-border bg-card px-4">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <h1 className="font-display font-semibold text-foreground">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xs font-medium text-primary-foreground">TC</span>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-3 sm:p-6 overflow-auto">
            <DashboardView />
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

    {/* Tabs: Jobpost / Employments */}
    <Tabs defaultValue="jobpost" className="w-full">
      <TabsList className="w-full flex overflow-x-auto">
        <TabsTrigger value="jobpost" className="flex-1 text-xs sm:text-sm">Jobpost</TabsTrigger>
        <TabsTrigger value="employments" className="flex-1 text-xs sm:text-sm">Employments</TabsTrigger>
      </TabsList>
      <TabsContent value="jobpost">
        <JobpostTab />
      </TabsContent>
      <TabsContent value="employments">
        <EmploymentsTab />
      </TabsContent>
    </Tabs>
  </div>
);

export default Index;
