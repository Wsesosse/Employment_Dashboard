const EmployerProfile = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-lg bg-card p-4 shadow-sm border border-border">
        <h3 className="font-display font-semibold text-card-foreground mb-2">Company Summary</h3>
        <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          <div>
            <p className="text-xs uppercase tracking-wide">Total Jobs</p>
            <p className="text-xl font-display text-card-foreground">128</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide">Completed</p>
            <p className="text-xl font-display text-card-foreground">76</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide">Rating</p>
            <p className="text-xl font-display text-card-foreground">4.6/5</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide">Active Workers</p>
            <p className="text-xl font-display text-card-foreground">18</p>
          </div>
        </div>
      </div>
      <div className="rounded-lg bg-card p-4 shadow-sm border border-border">
        <h3 className="font-display font-semibold text-card-foreground mb-2">Company Info</h3>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p><span className="text-card-foreground font-medium">Name:</span> Acme Jobs Co., Ltd.</p>
          <p><span className="text-card-foreground font-medium">Industry:</span> Staffing & Recruitment</p>
          <p><span className="text-card-foreground font-medium">Contact:</span> hr@acmejobs.com · 02-123-4567</p>
          <p><span className="text-card-foreground font-medium">Address:</span> Bangkok, Thailand</p>
        </div>
      </div>
    </div>
  );
};

export default EmployerProfile;
