import { Clock, CalendarDays, FileText, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmployeeQuickActions = () => {
  return (
    <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-4">ดำเนินการด่วน</h3>
      <div className="grid grid-cols-2 gap-3">
        <Button className="h-auto flex-col gap-2 py-4 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Clock className="h-5 w-5" />
          <span className="text-xs font-medium">ลงเวลาเข้างาน</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 border-border text-card-foreground hover:bg-accent">
          <Clock className="h-5 w-5" />
          <span className="text-xs font-medium">ลงเวลาออกงาน</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 border-border text-card-foreground hover:bg-accent">
          <CalendarDays className="h-5 w-5" />
          <span className="text-xs font-medium">ขอลาหยุด</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 border-border text-card-foreground hover:bg-accent">
          <FileText className="h-5 w-5" />
          <span className="text-xs font-medium">ดูสลิปเงินเดือน</span>
        </Button>
      </div>
    </div>
  );
};

export default EmployeeQuickActions;
