import {
  LayoutDashboard,
  Users,
  CalendarDays,
  DollarSign,
  ClipboardList,
  Settings,
  Building2,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

interface DashboardSidebarProps {
  activeView: "employer" | "employee";
  onViewChange: (view: "employer" | "employee") => void;
}

const employerItems = [
  { title: "แดชบอร์ด", icon: LayoutDashboard },
  { title: "พนักงาน", icon: Users },
  { title: "การเข้างาน", icon: CalendarDays },
  { title: "เงินเดือน", icon: DollarSign },
  { title: "คำขออนุมัติ", icon: ClipboardList },
];

const employeeItems = [
  { title: "แดชบอร์ด", icon: LayoutDashboard },
  { title: "ข้อมูลส่วนตัว", icon: Users },
  { title: "ลาหยุด", icon: CalendarDays },
  { title: "เงินเดือน", icon: DollarSign },
];

const DashboardSidebar = ({ activeView, onViewChange }: DashboardSidebarProps) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const items = activeView === "employer" ? employerItems : employeeItems;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-sidebar-foreground" />
            <span className="font-display font-bold text-lg text-sidebar-foreground">HR Portal</span>
          </div>
        )}
        {collapsed && <Building2 className="h-6 w-6 text-sidebar-foreground mx-auto" />}
      </SidebarHeader>

      <SidebarContent>
        {/* View switcher */}
        {!collapsed && (
          <div className="px-3 mb-2">
            <div className="flex rounded-lg bg-sidebar-accent p-1">
              <button
                onClick={() => onViewChange("employer")}
                className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${
                  activeView === "employer"
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:text-sidebar-foreground/80"
                }`}
              >
                นายจ้าง
              </button>
              <button
                onClick={() => onViewChange("employee")}
                className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${
                  activeView === "employee"
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:text-sidebar-foreground/80"
                }`}
              >
                ลูกจ้าง
              </button>
            </div>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-muted">เมนูหลัก</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item, i) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={i === 0}
                    className="text-sidebar-foreground hover:bg-sidebar-accent data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  >
                    <item.icon className="h-4 w-4" />
                    {!collapsed && <span>{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="text-sidebar-foreground hover:bg-sidebar-accent">
                  <Settings className="h-4 w-4" />
                  {!collapsed && <span>ตั้งค่า</span>}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default DashboardSidebar;
