import { RiskLevel } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <Badge
      className={cn(
        "text-xs font-semibold border-0",
        level === "Normal" && "risk-normal",
        level === "Early Concern" && "risk-early",
        level === "Needs Attention" && "risk-attention"
      )}
    >
      {level}
    </Badge>
  );
}
