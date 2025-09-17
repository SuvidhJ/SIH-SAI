// src/components/dashboard/talent-pipeline.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export interface Athlete {
  id: number;
  name: string;
  sport: string;
  state: string;
}

export interface TalentPipelineProps {
  searchQuery: string;
  selectedState: string;
  onAthleteClick?: (athlete: Athlete) => void;
}

const mockAthletes: Athlete[] = [
  { id: 1, name: "Aarav Sharma", sport: "Athletics", state: "Delhi" },
  { id: 2, name: "Priya Nair", sport: "Swimming", state: "Kerala" },
  { id: 3, name: "Rohan Singh", sport: "Boxing", state: "Punjab" },
];

export default function TalentPipeline({
  searchQuery,
  selectedState,
  onAthleteClick,
}: TalentPipelineProps) {
  const filtered = mockAthletes.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedState === "all" ||
        a.state.toLowerCase() === selectedState.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Talent Pipeline</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {filtered.map((athlete) => (
          <div
            key={athlete.id}
            onClick={() => onAthleteClick?.(athlete)}
            className="flex items-center justify-between rounded-md border p-3 hover:bg-gray-50 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{athlete.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{athlete.name}</p>
                <p className="text-sm text-gray-500">
                  {athlete.sport} • {athlete.state}
                </p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
