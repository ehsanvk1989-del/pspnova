import type { ReactNode } from 'react';
import { Card, CardHeader } from './ui/Card';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  height?: number;
}

export function ChartCard({
  title,
  subtitle,
  action,
  children,
  height = 260,
}: ChartCardProps) {
  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} action={action} />
      <div className="p-5" style={{ height }}>
        {children}
      </div>
    </Card>
  );
}
