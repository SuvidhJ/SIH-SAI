// components/dashboard/athlete-profile-modal.tsx
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  MapPin,
  Calendar,
  Phone,
  Mail,
  Trophy,
  TrendingUp,
  Activity,
  Target,
  Download,
  Share2,
  Edit,
  CheckCircle,
  Brain,
} from "lucide-react";
import {
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Athlete = {
  registrationId?: string;
  name?: string;
  avatar?: string;
  location?: string;
  age?: number;
  phone?: string;
  email?: string;
  overallScore?: number;
  status?: string;
};

type Props = {
  athlete: Athlete | null;
  onClose: () => void;
};

export default function AthleteProfileModal({ athlete, onClose }: Props) {
  const isOpen = !!athlete;

  const performanceHistory = [
    { month: "Jan", score: 72 },
    { month: "Feb", score: 75 },
    { month: "Mar", score: 78 },
    { month: "Apr", score: 82 },
    { month: "May", score: 85 },
    { month: "Jun", score: 88 },
  ];

  const skillsData = [
    { skill: "Speed", value: 85, benchmark: 75 },
    { skill: "Strength", value: 92, benchmark: 80 },
    { skill: "Endurance", value: 78, benchmark: 82 },
    { skill: "Agility", value: 88, benchmark: 78 },
    { skill: "Flexibility", value: 81, benchmark: 85 },
  ];

  const initials =
    athlete?.name
      ?.trim()
      .split(" ")
      .map((n) => n[0]?.toUpperCase())
      .slice(0, 2)
      .join("") || "A";

  const displayScore =
    typeof athlete?.overallScore === "number" ? athlete?.overallScore : 88.3;
  const status = athlete?.status || "Elite Prospect";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="
          max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl
          p-0
          md:max-h-[90dvh] lg:w-full
        "
      >
        <DialogHeader
          className="
            sticky top-0 z-10 border-b bg-white p-4 md:p-6
          "
        >
          <DialogTitle className="flex items-center justify-between gap-3">
            <span className="text-lg md:text-xl font-semibold">
              Athlete Profile
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="bg-white hover:bg-gray-50"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-white hover:bg-gray-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                size="sm"
                className="bg-orange-600 hover:bg-orange-700 text-white"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 md:p-6 lg:p-8 overflow-y-auto md:max-h-[calc(90dvh_-_72px)]">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-gradient-to-r from-orange-50 to-green-50 p-6 rounded-lg border border-gray-200">
            <Avatar className="w-20 h-20 md:w-24 md:h-24 ring-2 ring-white shadow-sm">
              <AvatarImage
                src={athlete?.avatar}
                alt={`${athlete?.name || "Athlete"} avatar`}
              />
              <AvatarFallback className="text-lg font-semibold bg-white">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold mb-1 break-words">
                {athlete?.name || "Unnamed Athlete"}
              </h2>
              <p className="text-gray-600 mb-4 text-sm">
                ID: {athlete?.registrationId || "N/A"}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">
                    {athlete?.location || "Unknown location"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Age: {athlete?.age ?? "N/A"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">
                    {athlete?.phone || "+91 98765 43210"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">
                    {athlete?.email || "athlete@email.com"}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center w-full md:w-auto">
              <div className="text-3xl font-extrabold text-orange-600">
                {displayScore}
              </div>
              <p className="text-sm text-gray-600">Overall Score</p>
              <Badge className="mt-2 bg-green-100 text-green-800 border border-green-200">
                {status}
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="performance" className="w-full mt-6">
            <TabsList
              className="
                grid w-full grid-cols-2 md:grid-cols-4 gap-2 bg-gray-100 p-1 rounded-lg
              "
            >
              <TabsTrigger
                value="performance"
                className="
                  data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm
                  rounded-md text-sm
                "
              >
                Performance
              </TabsTrigger>
              <TabsTrigger
                value="tests"
                className="
                  data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm
                  rounded-md text-sm
                "
              >
                Test Results
              </TabsTrigger>
              <TabsTrigger
                value="progress"
                className="
                  data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm
                  rounded-md text-sm
                "
              >
                Progress
              </TabsTrigger>
              <TabsTrigger
                value="recommendations"
                className="
                  data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm
                  rounded-md text-sm
                "
              >
                Recommendations
              </TabsTrigger>
            </TabsList>

            <TabsContent value="performance" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Skills Radar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[260px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={skillsData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="skill" />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} />
                          <Radar
                            name="Athlete"
                            dataKey="value"
                            stroke="#ff6b35"
                            fill="#ff6b35"
                            fillOpacity={0.6}
                          />
                          <Radar
                            name="Benchmark"
                            dataKey="benchmark"
                            stroke="#22c55e"
                            fill="#22c55e"
                            fillOpacity={0.25}
                          />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Performance Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[260px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={performanceHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="score"
                            stroke="#ff6b35"
                            strokeWidth={2}
                            dot={{ fill: "#ff6b35" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm text-gray-600">Rank</span>
                    </div>
                    <p className="text-2xl font-bold">#127</p>
                    <p className="text-xs text-gray-500">National</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-gray-600">
                        Tests Passed
                      </span>
                    </div>
                    <p className="text-2xl font-bold">12/15</p>
                    <p className="text-xs text-gray-500">80% success</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">Improvement</span>
                    </div>
                    <p className="text-2xl font-bold">+22%</p>
                    <p className="text-xs text-gray-500">Last 3 months</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-purple-600" />
                      <span className="text-sm text-gray-600">Consistency</span>
                    </div>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-xs text-gray-500">Very High</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tests" className="mt-4">
              <div className="space-y-3">
                {[
                  {
                    name: "Vertical Jump",
                    score: 92,
                    date: "2024-06-15",
                    status: "verified",
                  },
                  {
                    name: "Shuttle Run",
                    score: 88,
                    date: "2024-06-15",
                    status: "verified",
                  },
                  {
                    name: "Sit-ups",
                    score: 95,
                    date: "2024-06-14",
                    status: "verified",
                  },
                  {
                    name: "Endurance Run",
                    score: 85,
                    date: "2024-06-14",
                    status: "verified",
                  },
                  {
                    name: "Sprint 100m",
                    score: 90,
                    date: "2024-06-13",
                    status: "verified",
                  },
                ].map((test, idx) => (
                  <Card
                    key={idx}
                    className="bg-white border border-gray-200 shadow-sm"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="font-semibold truncate">
                            {test.name}
                          </h4>
                          <p className="text-sm text-gray-500">{test.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-600">
                            {test.score}
                          </p>
                          <Badge className="bg-green-100 text-green-800 border border-green-200 capitalize">
                            {test.status}
                          </Badge>
                        </div>
                      </div>
                      <Progress
                        value={test.score}
                        className="mt-3 h-2 bg-gray-200"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="progress" className="mt-4">
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle>Training Milestones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        milestone: "Basic Fitness Achieved",
                        date: "2024-03-15",
                        completed: true,
                      },
                      {
                        milestone: "Advanced Training Started",
                        date: "2024-04-20",
                        completed: true,
                      },
                      {
                        milestone: "State Level Qualification",
                        date: "2024-05-10",
                        completed: true,
                      },
                      {
                        milestone: "National Camp Selection",
                        date: "2024-07-01",
                        completed: false,
                      },
                      {
                        milestone: "Elite Athlete Status",
                        date: "2024-09-01",
                        completed: false,
                      },
                    ].map((m, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            m.completed
                              ? "bg-green-100 border border-green-200"
                              : "bg-gray-100 border border-gray-200"
                          }`}
                        >
                          {m.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <div className="w-3 h-3 bg-gray-400 rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4
                            className={`font-medium ${
                              m.completed ? "text-gray-900" : "text-gray-500"
                            }`}
                          >
                            {m.milestone}
                          </h4>
                          <p className="text-sm text-gray-500">{m.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="recommendations" className="mt-4">
              <div className="space-y-4">
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-600" />
                      AI-Generated Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-800 mb-2">
                        Focus on Endurance Training
                      </h4>
                      <p className="text-sm text-gray-700">
                        Based on recent performance data, increasing endurance
                        training by 20% could improve overall performance by an
                        estimated 8-10%.
                      </p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-2">
                        Nutrition Optimization
                      </h4>
                      <p className="text-sm text-gray-700">
                        Consider consulting with a sports nutritionist. Current
                        performance patterns suggest potential for improvement
                        through dietary adjustments.
                      </p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">
                        Mental Training Program
                      </h4>
                      <p className="text-sm text-gray-700">
                        Incorporating visualization and mental resilience
                        training could help maintain consistency during
                        high-pressure situations.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
