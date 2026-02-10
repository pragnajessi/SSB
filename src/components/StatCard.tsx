import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: "default" | "accent" | "warning" | "danger";
}

const variantStyles = {
  default: "border-l-4 border-l-primary",
  accent: "border-l-4 border-l-accent",
  warning: "border-l-4 border-l-risk-early",
  danger: "border-l-4 border-l-risk-attention",
};

export function StatCard({ title, value, icon: Icon, description, variant = "default" }: StatCardProps) {
  return (
    <Card className={cn("shadow-card hover:shadow-elevated transition-shadow", variantStyles[variant])}>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
          variant === "default" && "bg-primary/10 text-primary",
          variant === "accent" && "bg-accent/10 text-accent",
          variant === "warning" && "bg-risk-early/10 text-risk-early",
          variant === "danger" && "bg-risk-attention/10 text-risk-attention",
        )}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold font-display text-foreground">{value}</p>
          {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
