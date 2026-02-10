import { studentAttendance, studentMarks, timetables, notifications } from "@/data/mockData";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { User, Calendar, BookOpen, Clock, Bell, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function StudentDashboard() {
  const marksData = studentMarks.map(m => ({ name: m.subject.slice(0, 8), total: m.total }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile */}
      <Card className="shadow-card border-l-4 border-l-primary">
        <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary text-primary-foreground font-display text-xl font-bold">
            AS
          </div>
          <div className="flex-1">
            <h1 className="font-display text-xl font-bold text-foreground">Aarav Sharma</h1>
            <p className="text-sm text-muted-foreground">STU001 · Computer Science · Year 2</p>
            <div className="flex flex-wrap gap-3 mt-2">
              <div className="flex items-center gap-1 text-sm"><Calendar className="h-4 w-4 text-accent" /> Attendance: <strong>92%</strong></div>
              <div className="flex items-center gap-1 text-sm"><BookOpen className="h-4 w-4 text-accent" /> Marks: <strong>85%</strong></div>
              <RiskBadge level="Normal" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2"><Bell className="h-5 w-5" /> Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map(n => (
              <div key={n.id} className="flex items-start gap-3 rounded-lg border p-3">
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${n.type === "danger" ? "bg-risk-attention" : n.type === "warning" ? "bg-risk-early" : "bg-accent"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{n.message}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{n.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Attendance */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Day-wise Attendance</CardTitle></CardHeader>
          <CardContent className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentAttendance.dayWise.map((d, i) => (
                  <TableRow key={i}>
                    <TableCell>{d.date}</TableCell>
                    <TableCell>
                      <Badge variant={d.status === "Present" ? "default" : d.status === "Late" ? "secondary" : "destructive"}>
                        {d.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Period-wise (Today)</CardTitle></CardHeader>
          <CardContent className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentAttendance.periodWise.map((p, i) => (
                  <TableRow key={i}>
                    <TableCell>{p.period}</TableCell>
                    <TableCell>{p.subject}</TableCell>
                    <TableCell>
                      <Badge variant={p.status === "Present" ? "default" : "destructive"}>
                        {p.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Marks */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display">Subject Marks</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={marksData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip />
              <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="overflow-auto mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Internal 1</TableHead>
                  <TableHead>Internal 2</TableHead>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentMarks.map((m, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{m.subject}</TableCell>
                    <TableCell>{m.internal1}</TableCell>
                    <TableCell>{m.internal2}</TableCell>
                    <TableCell>{m.assignment}</TableCell>
                    <TableCell className="font-bold">{m.total}</TableCell>
                    <TableCell><Badge variant="secondary">{m.grade}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Timetable */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display flex items-center gap-2"><Clock className="h-5 w-5" /> Class Timetables</CardTitle></CardHeader>
        <CardContent>
          <Tabs defaultValue="Class A">
            <TabsList className="mb-4 flex-wrap">
              {Object.keys(timetables).map(c => (
                <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
              ))}
            </TabsList>
            {Object.entries(timetables).map(([cls, schedule]) => (
              <TabsContent key={cls} value={cls}>
                <div className="overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Mon</TableHead>
                        <TableHead>Tue</TableHead>
                        <TableHead>Wed</TableHead>
                        <TableHead>Thu</TableHead>
                        <TableHead>Fri</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {schedule.map((row, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-mono text-xs whitespace-nowrap">{row.time}</TableCell>
                          <TableCell className="text-sm">{row.mon}</TableCell>
                          <TableCell className="text-sm">{row.tue}</TableCell>
                          <TableCell className="text-sm">{row.wed}</TableCell>
                          <TableCell className="text-sm">{row.thu}</TableCell>
                          <TableCell className="text-sm">{row.fri}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
