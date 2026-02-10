import { students } from "@/data/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, TrendingDown } from "lucide-react";

export default function AdminAlerts() {
  const atRisk = students.filter(s => s.riskLevel !== "Normal");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Student Alerts</h1>
        <p className="text-muted-foreground">Students requiring attention based on performance metrics</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {atRisk.map((student) => (
          <Card key={student.id} className="shadow-card hover:shadow-elevated transition-shadow border-l-4 border-l-risk-attention">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="font-display text-lg">{student.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{student.id} · {student.department} · Year {student.year}</p>
                </div>
                <RiskBadge level={student.riskLevel} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-risk-attention" />
                  <span>Attendance: <strong>{student.attendance}%</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-risk-early" />
                  <span>Marks: <strong>{student.marks}%</strong></span>
                </div>
              </div>
              {student.riskLevel === "Needs Attention" && (
                <p className="mt-3 text-xs text-risk-attention font-medium">
                  ⚠ Immediate intervention recommended — attendance and marks below threshold
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
