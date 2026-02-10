import { useAuth } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import { useNavigate, Outlet } from "react-router-dom";
import {
  LayoutDashboard, AlertTriangle, Users, BookOpen, MessageSquare,
  ClipboardCheck, Phone, LogOut, GraduationCap, Menu, X
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const adminLinks = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/alerts", icon: AlertTriangle, label: "Alerts" },
  { to: "/teachers", icon: Phone, label: "Teacher Contacts" },
  { to: "/self-check", icon: ClipboardCheck, label: "Self Check" },
  { to: "/chat", icon: MessageSquare, label: "AI Chat" },
];

const teacherLinks = [
  { to: "/teacher", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/teachers", icon: Phone, label: "Teacher Contacts" },
  { to: "/self-check", icon: ClipboardCheck, label: "Self Check" },
  { to: "/chat", icon: MessageSquare, label: "AI Chat" },
];

const studentLinks = [
  { to: "/student", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/teachers", icon: Phone, label: "Teacher Contacts" },
  { to: "/self-check", icon: ClipboardCheck, label: "Self Check" },
  { to: "/chat", icon: MessageSquare, label: "AI Chat" },
];

export default function DashboardLayout() {
  const { role, logout, userName } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = role === "admin" ? adminLinks : role === "teacher" ? teacherLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 gradient-hero text-primary-foreground transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
            <GraduationCap className="h-8 w-8 text-sidebar-primary" />
            <div>
              <h1 className="font-display text-lg font-bold leading-tight">Silent Struggle</h1>
              <p className="text-xs opacity-70">Detector</p>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden">
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/admin" || link.to === "/teacher" || link.to === "/student"}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                onClick={() => setSidebarOpen(false)}
              >
                <link.icon className="h-4 w-4" />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-sidebar-border p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent text-xs font-bold text-sidebar-accent-foreground">
                {userName.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{userName}</p>
                <p className="text-xs capitalize opacity-70">{role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 shadow-card lg:px-6">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <Menu className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {role === "admin" ? "Admin" : role === "teacher" ? "Teacher" : "Student"} Panel
            </h2>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
