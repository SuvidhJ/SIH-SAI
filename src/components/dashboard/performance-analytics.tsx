// components/dashboard/performance-analytics.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity } from "lucide-react";
import {
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const performanceData = [
  { month: "Jan", submissions: 4200, verified: 3800, elite: 320 },
  { month: "Feb", submissions: 5100, verified: 4600, elite: 410 },
  { month: "Mar", submissions: 6300, verified: 5700, elite: 520 },
  { month: "Apr", submissions: 7800, verified: 7100, elite: 680 },
  { month: "May", submissions: 9200, verified: 8400, elite: 810 },
  { month: "Jun", submissions: 10500, verified: 9600, elite: 950 },
];

const testPerformance = [
  { test: "Vertical Jump", avgScore: 85, benchmark: 75 },
  { test: "Shuttle Run", avgScore: 78, benchmark: 80 },
  { test: "Sit-ups", avgScore: 92, benchmark: 85 },
  { test: "Endurance", avgScore: 73, benchmark: 70 },
  { test: "Sprint", avgScore: 88, benchmark: 82 },
];

const radarData = [
  { skill: "Speed", A: 86, B: 75, fullMark: 100 },
  { skill: "Strength", A: 92, B: 88, fullMark: 100 },
  { skill: "Endurance", A: 78, B: 82, fullMark: 100 },
  { skill: "Agility", A: 88, B: 79, fullMark: 100 },
  { skill: "Flexibility", A: 81, B: 85, fullMark: 100 },
  { skill: "Power", A: 95, B: 87, fullMark: 100 },
];

export default function PerformanceAnalytics() {
  return (
    <Card className="h-[500px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-green-600" />
          Performance Analytics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trends" className="h-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="tests">Test Scores</TabsTrigger>
            <TabsTrigger value="comparison">Comparison</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient
                    id="colorSubmissions"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ff6b35" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="colorVerified"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#4ade80" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="submissions"
                  stroke="#ff6b35"
                  fillOpacity={1}
                  fill="url(#colorSubmissions)"
                />
                <Area
                  type="monotone"
                  dataKey="verified"
                  stroke="#4ade80"
                  fillOpacity={1}
                  fill="url(#colorVerified)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="tests" className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={testPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="test" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="avgScore" fill="#ff6b35" />
                <Bar dataKey="benchmark" fill="#4ade80" />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="comparison" className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Top Athletes"
                  dataKey="A"
                  stroke="#ff6b35"
                  fill="#ff6b35"
                  fillOpacity={0.6}
                />
                <Radar
                  name="Average"
                  dataKey="B"
                  stroke="#4ade80"
                  fill="#4ade80"
                  fillOpacity={0.6}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
