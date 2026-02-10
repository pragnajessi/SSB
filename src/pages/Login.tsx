import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Shield, BookOpen, User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import edu3d from "@/assets/education-3d.png";

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-primary-foreground/20"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3], scale: [1, 1.2, 1] }}
    transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay }}
  />
);

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: "admin" | "teacher" | "student") => {
    login(role);
    navigate(role === "admin" ? "/admin" : role === "teacher" ? "/teacher" : "/student");
  };

  const roles = [
    { role: "admin" as const, icon: Shield, label: "Admin", desc: "Manage all students, view alerts & analytics", gradient: "from-violet-500 to-purple-600" },
    { role: "teacher" as const, icon: BookOpen, label: "Teacher", desc: "View classes, track attendance & marks", gradient: "from-blue-500 to-cyan-500" },
    { role: "student" as const, icon: User, label: "Student", desc: "View your profile, attendance & marks", gradient: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left - Animated Hero */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden gradient-hero">
        {/* Animated particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <FloatingParticle
            key={i}
            delay={i * 0.4}
            x={`${10 + Math.random() * 80}%`}
            y={`${10 + Math.random() * 80}%`}
            size={4 + Math.random() * 8}
          />
        ))}

        {/* Glowing orbs */}
        <motion.div
          className="absolute w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ background: "hsl(258 89% 66%)", top: "10%", right: "-5%" }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-56 h-56 rounded-full blur-3xl opacity-20"
          style={{ background: "hsl(175 55% 45%)", bottom: "15%", left: "-5%" }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.1, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        />

        <div className="relative z-20 flex flex-col justify-center items-center w-full px-12">
          {/* 3D floating image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <motion.img
              src={edu3d}
              alt="3D Education Objects"
              className="w-80 h-80 object-contain drop-shadow-2xl"
              animate={{ y: [0, -15, 0], rotateZ: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <GraduationCap className="h-12 w-12 text-primary-foreground" />
              </motion.div>
              <Sparkles className="h-6 w-6 text-primary-foreground/60" />
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight mb-4 text-primary-foreground">
              Silent Struggle<br />Detector
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-md mx-auto">
              Identifying students who need support before it's too late. Early detection, better outcomes.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right - Login */}
      <div className="flex flex-1 items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile header */}
          <div className="lg:hidden flex flex-col items-center gap-3 mb-8">
            <motion.img
              src={edu3d}
              alt="Education"
              className="w-40 h-40 object-contain"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-foreground">Silent Struggle Detector</h1>
            </div>
          </div>

          <h2 className="font-display text-3xl font-bold text-foreground mb-1">Welcome back</h2>
          <p className="text-muted-foreground mb-8">Select your role to continue</p>

          <div className="space-y-4">
            {roles.map((r, i) => (
              <motion.button
                key={r.role}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleLogin(r.role)}
                className="flex w-full items-center gap-4 rounded-2xl border-2 border-border bg-card p-5 text-left shadow-card transition-colors hover:border-primary hover:shadow-elevated group"
              >
                <motion.div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${r.gradient} text-primary-foreground shadow-lg`}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <r.icon className="h-7 w-7" />
                </motion.div>
                <div className="flex-1">
                  <p className="font-display font-bold text-foreground text-lg">{r.label}</p>
                  <p className="text-sm text-muted-foreground">{r.desc}</p>
                </div>
                <motion.div
                  className="text-muted-foreground/40 group-hover:text-primary"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  →
                </motion.div>
              </motion.button>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-center text-xs text-muted-foreground"
          >
            This is a demo application. Click any role to explore.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
