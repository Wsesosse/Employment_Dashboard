import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const PayslipCard = () => {
  return (
    <div className="rounded-lg bg-card p-5 shadow-sm border border-border">
      <h3 className="font-display font-semibold text-card-foreground mb-4">สลิปเงินเดือนล่าสุด</h3>
      <div className="rounded-lg bg-secondary p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-card-foreground">กุมภาพันธ์ 2026</p>
            <p className="text-xs text-muted-foreground">จ่ายวันที่ 28 ก.พ. 2026</p>
          </div>
        </div>
        <div className="space-y-2 mb-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">เงินเดือน</span>
            <span className="text-card-foreground font-medium">฿35,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">หักประกันสังคม</span>
            <span className="text-destructive font-medium">-฿750</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">หักภาษี</span>
            <span className="text-destructive font-medium">-฿1,250</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between text-sm font-semibold">
            <span className="text-card-foreground">สุทธิ</span>
            <span className="text-success">฿33,000</span>
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full border-border text-card-foreground hover:bg-accent">
          <Download className="h-4 w-4 mr-2" />
          ดาวน์โหลด PDF
        </Button>
      </div>
    </div>
  );
};

export default PayslipCard;
