import { students } from "@/data/mockData";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Users, AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const totalStudents = students.length;
  const normal = students.filter(s => s.riskLevel === "Normal").length;
  const early = students.filter(s => s.riskLevel === "Early Concern").length;
  const attention = students.filter(s => s.riskLevel === "Needs Attention").length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of all students and risk levels</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Students" value={totalStudents} icon={Users} variant="default" />
        <StatCard title="Normal" value={normal} icon={CheckCircle} variant="accent" description="Low risk" />
        <StatCard title="Early Concern" value={early} icon={AlertCircle} variant="warning" description="Monitor closely" />
        <StatCard title="Needs Attention" value={attention} icon={AlertTriangle} variant="danger" description="Immediate action" />
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Student Overview</CardTitle>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student, i) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b transition-colors hover:bg-muted/50"
                >
                  <TableCell className="font-mono text-sm">{student.id}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.department}</TableCell>
                  <TableCell>{student.year}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={student.attendance} className="w-16 h-2" />
                      <span className="text-sm">{student.attendance}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={student.marks} className="w-16 h-2" />
                      <span className="text-sm">{student.marks}%</span>
                    </div>
                  </TableCell>
                  <TableCell><RiskBadge level={student.riskLevel} /></TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
