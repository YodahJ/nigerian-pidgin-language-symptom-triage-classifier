import { Prediction } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResultCardProps {
  title: string;
  prediction: Prediction;
}

const URGENCY_CONFIG = {
  urgent: {
    label: 'Urgent Attention',
    color: 'bg-red-500 text-white',
    icon: AlertCircle,
    border: 'border-red-500'
  },
  see_doctor_soon: {
    label: 'See Doctor Soon',
    color: 'bg-amber-500 text-white',
    icon: Clock,
    border: 'border-amber-500'
  },
  self_care: {
    label: 'Self Care',
    color: 'bg-green-500 text-white',
    icon: CheckCircle2,
    border: 'border-green-500'
  }
};

export function ResultCard({ title, prediction }: ResultCardProps) {
  const config = URGENCY_CONFIG[prediction.urgency];
  const Icon = config.icon;

  return (
    <Card className={cn("overflow-hidden transition-all duration-300", config.border, "border-t-4")}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{title}</CardTitle>
          <Badge className={config.color}>{config.label}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3 mb-2">
          <div className={cn("p-2 rounded-full", config.color)}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xl leading-tight">{prediction.label}</h3>
            <p className="text-sm text-muted-foreground">Confidence: {(prediction.confidence * 100).toFixed(1)}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
