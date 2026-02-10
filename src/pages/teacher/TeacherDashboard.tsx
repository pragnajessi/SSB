import { classes, assignments, announcements, students } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RiskBadge } from "@/components/RiskBadge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BookOpen, Users, Megaphone, ClipboardList } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Progress } from "@/components/ui/progress";

export default function TeacherDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary text-primary-foreground font-display text-xl font-bold">
          SA
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Prof. Sunita Agarwal</h1>
          <p className="text-muted-foreground">Digital Electronics · Electronics Department</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Classes" value={6} icon={BookOpen} variant="default" />
        <StatCard title="Total Students" value={250} icon={Users} variant="accent" />
        <StatCard title="Assignments" value={assignments.length} icon={ClipboardList} variant="warning" />
      </div>

      {/* Classes with Charts */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Class Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="Class A">
            <TabsList className="mb-4 flex-wrap">
              {classes.map(c => (
                <TabsTrigger key={c.name} value={c.name}>{c.name}</TabsTrigger>
              ))}
            </TabsList>
            {classes.map(cls => (
              <TabsContent key={cls.name} value={cls.name}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Attendance Trend</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={cls.attendanceTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                        <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-1))" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Average Marks Trend</p>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={cls.marksTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                        <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-2))" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="mt-4 flex gap-6 text-sm text-muted-foreground">
                  <span>Students: <strong className="text-foreground">{cls.students}</strong></span>
                  <span>Avg Attendance: <strong className="text-foreground">{cls.avgAttendance}%</strong></span>
                  <span>Avg Marks: <strong className="text-foreground">{cls.avgMarks}%</strong></span>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Assignments */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2"><ClipboardList className="h-5 w-5" /> Assignments</CardTitle>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map(a => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.title}</TableCell>
                  <TableCell>{a.class}</TableCell>
                  <TableCell>{a.dueDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={(a.submitted / a.total) * 100} className="w-16 h-2" />
                      <span className="text-sm">{a.submitted}/{a.total}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={a.status === "Completed" ? "default" : "secondary"}>
                      {a.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Announcements */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2"><Megaphone className="h-5 w-5" /> Announcements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {announcements.map(a => (
              <div key={a.id} className="rounded-lg border bg-muted/30 p-4">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-foreground">{a.title}</h4>
                  <span className="text-xs text-muted-foreground">{a.date}</span>
                </div>
                <p className="text-sm text-muted-foreground">{a.content}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Student Performance */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Student Performance</CardTitle>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.slice(0, 8).map(s => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-sm">{s.id}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>{s.department}</TableCell>
                  <TableCell>{s.attendance}%</TableCell>
                  <TableCell>{s.marks}%</TableCell>
                  <TableCell><RiskBadge level={s.riskLevel} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
