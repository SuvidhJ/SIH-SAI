// src/components/dashboard/cheat-detection-alerts.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, XCircle } from "lucide-react";

export type AlertSeverity = "high" | "medium" | "low";

export interface Alert {
  id: number;
  type: string;
  severity: AlertSeverity;
}

export interface CheatDetectionAlertsProps {
  alerts?: Alert[];
}

const defaultAlerts: Alert[] = [
  { id: 1, type: "Suspicious Activity", severity: "high" },
  { id: 2, type: "Unusual Performance Spike", severity: "medium" },
  { id: 3, type: "Cleared Case", severity: "low" },
];

export default function CheatDetectionAlerts({
  alerts = defaultAlerts,
}: CheatDetectionAlertsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cheat Detection Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex items-center gap-3 rounded-md border p-3"
          >
            {alert.severity === "high" && (
              <XCircle className="h-5 w-5 text-red-500" />
            )}
            {alert.severity === "medium" && (
              <AlertCircle className="h-5 w-5 text-yellow-500" />
            )}
            {alert.severity === "low" && (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
            <p className="font-medium">{alert.type}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
