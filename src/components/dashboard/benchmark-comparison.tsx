// src/components/dashboard/benchmark-comparison.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export interface BenchmarkComparisonProps {
  benchmarks?: { label: string; value: number }[];
}

export default function BenchmarkComparison({
  benchmarks = [
    { label: "Speed", value: 75 },
    { label: "Endurance", value: 60 },
    { label: "Strength", value: 85 },
  ],
}: BenchmarkComparisonProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Benchmark Comparison</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {benchmarks.map((b) => (
          <div key={b.label}>
            <p className="mb-1 text-sm font-medium">{b.label}</p>
            <Progress value={b.value} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
