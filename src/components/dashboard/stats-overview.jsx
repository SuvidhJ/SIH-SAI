// components/dashboard/stats-overview.tsx
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Video,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import CountUp from "react-countup";

const stats = [
  {
    title: "Total Athletes",
    value: 45678,
    change: 12.5,
    icon: Users,
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    progress: 78,
  },
  {
    title: "Videos Processed",
    value: 128934,
    change: 8.3,
    icon: Video,
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100",
    progress: 65,
  },
  {
    title: "Verified Athletes",
    value: 38456,
    change: -2.1,
    icon: CheckCircle,
    color: "from-green-500 to-green-600",
    bgColor: "from-green-50 to-green-100",
    progress: 84,
  },
  {
    title: "Elite Prospects",
    value: 2341,
    change: 15.7,
    icon: Target,
    color: "from-orange-500 to-orange-600",
    bgColor: "from-orange-50 to-orange-100",
    progress: 92,
  },
];
// components/dashboard/stats-overview.tsx (continued)
export default function StatsOverview({ dateRange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-50`}
            />
            <CardHeader className="relative pb-2">
              <div className="flex items-center justify-between">
                <div
                  className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.change > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change > 0 ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  <span className="font-medium">{Math.abs(stat.change)}%</span>
                </div>
              </div>
              <CardTitle className="text-sm font-medium text-gray-600 mt-3">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold text-gray-900">
                <CountUp end={stat.value} duration={2.5} separator="," />
              </div>
              <Progress value={stat.progress} className="mt-3 h-1.5" />
              <p className="text-xs text-gray-500 mt-2">
                {stat.progress}% of monthly target
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
