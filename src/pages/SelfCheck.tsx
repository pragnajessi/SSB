import { useState } from "react";
import { selfCheckQuestions } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/RiskBadge";
import { ClipboardCheck, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import type { RiskLevel } from "@/data/mockData";

export default function SelfCheck() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<RiskLevel | null>(null);

  const handleSelect = (qId: number, optIndex: number) => {
    setAnswers(prev => ({ ...prev, [qId]: optIndex }));
  };

  const handleSubmit = () => {
    const total = Object.values(answers).reduce((sum, v) => sum + v, 0);
    const avg = total / selfCheckQuestions.length;
    if (avg < 1) setResult("Normal");
    else if (avg < 2) setResult("Early Concern");
    else setResult("Needs Attention");
  };

  const reset = () => { setAnswers({}); setResult(null); };

  const allAnswered = Object.keys(answers).length === selfCheckQuestions.length;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
          <ClipboardCheck className="h-6 w-6 text-accent" /> Self Check
        </h1>
        <p className="text-muted-foreground">Answer honestly to understand your current academic well-being</p>
      </div>

      {!result ? (
        <>
          {selfCheckQuestions.map((q, qi) => (
            <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: qi * 0.05 }}>
              <Card className="shadow-card">
                <CardContent className="p-5">
                  <p className="font-medium text-foreground mb-3">{qi + 1}. {q.question}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => handleSelect(q.id, oi)}
                        className={`rounded-lg border px-4 py-2 text-sm transition-all ${
                          answers[q.id] === oi
                            ? "border-primary bg-primary/10 text-primary font-medium"
                            : "border-border bg-card text-foreground hover:bg-muted"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          <Button onClick={handleSubmit} disabled={!allAnswered} className="w-full" size="lg">
            Submit Assessment
          </Button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle className="font-display text-center">Your Result</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="flex justify-center"><RiskBadge level={result} /></div>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                {result === "Normal" && "You seem to be doing well! Keep up the good work and maintain your study habits."}
                {result === "Early Concern" && "You may be facing some challenges. Consider reaching out to a teacher or counselor for guidance."}
                {result === "Needs Attention" && "It looks like you might need support. Please don't hesitate to talk to your teachers, counselors, or trusted adults."}
              </p>
              <Button variant="outline" onClick={reset} className="gap-2">
                <RotateCcw className="h-4 w-4" /> Retake Assessment
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
