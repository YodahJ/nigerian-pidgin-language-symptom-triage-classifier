import { ModelMetrics } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface MetricsPanelProps {
  metrics: {
    modelA: ModelMetrics;
    modelB: ModelMetrics;
  };
}

export function MetricsPanel({ metrics }: MetricsPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
      <MetricCard title="Model A (LR)" metrics={metrics.modelA} />
      <MetricCard title="Model B (NB)" metrics={metrics.modelB} />
    </div>
  );
}

function MetricCard({ title, metrics }: { title: string; metrics: ModelMetrics }) {
  return (
    <Card className="bg-muted/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title} Performance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Accuracy</span>
            <span>{(metrics.accuracy * 100).toFixed(1)}%</span>
          </div>
          <Progress value={metrics.accuracy * 100} className="h-1.5" />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>Under-triage Rate</span>
            <span className="text-destructive">{(metrics.underTriageRate * 100).toFixed(1)}%</span>
          </div>
          <Progress value={metrics.underTriageRate * 100} className="h-1.5 bg-destructive/20 [&>div]:bg-destructive" />
        </div>
        <p className="text-[10px] text-muted-foreground italic">
          * Based on training on {metrics.totalSamples} Pidgin symptom samples.
        </p>
      </CardContent>
    </Card>
  );
}
