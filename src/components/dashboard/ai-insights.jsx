// components/dashboard/ai-insights.tsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Brain,
  TrendingUp,
  AlertCircle,
  Sparkles,
  Target,
  Users,
  Zap,
  ChevronRight,
} from "lucide-react";

const insights = [
  {
    id: 1,
    type: "talent",
    priority: "high",
    title: "Elite Prospect Identified",
    description:
      "3 athletes from rural Maharashtra show exceptional performance metrics",
    metric: "+15% above benchmark",
    icon: Target,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: 2,
    type: "anomaly",
    priority: "medium",
    title: "Unusual Pattern Detected",
    description:
      "Spike in submissions from Haryana region requires verification",
    metric: "247 submissions in 2 hours",
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    id: 3,
    type: "trend",
    priority: "low",
    title: "Performance Trend",
    description: "Endurance scores improving across all age groups",
    metric: "+8.3% this month",
    icon: TrendingUp,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: 4,
    type: "recommendation",
    priority: "high",
    title: "Training Recommendation",
    description: "Focus on agility training for 16-18 age group",
    metric: "23% below target",
    icon: Zap,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

export default function AIInsights() {
  const [expandedInsight, setExpandedInsight] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="h-[600px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            AI Insights
          </CardTitle>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            <Sparkles className="w-3 h-3 mr-1" />
            Live Analysis
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() =>
                  setExpandedInsight(
                    expandedInsight === insight.id ? null : insight.id
                  )
                }
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${insight.bgColor}`}>
                    <insight.icon className={`w-5 h-5 ${insight.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">
                        {insight.title}
                      </h4>
                      <Badge
                        variant="secondary"
                        className={getPriorityColor(insight.priority)}
                      >
                        {insight.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {insight.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${insight.color}`}>
                        {insight.metric}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          expandedInsight === insight.id ? "rotate-90" : ""
                        }`}
                      />
                    </div>

                    {expandedInsight === insight.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-gray-200"
                      >
                        <p className="text-sm text-gray-600 mb-3">
                          Based on analysis of{" "}
                          {Math.floor(Math.random() * 1000) + 500} data points
                        </p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button
                            size="sm"
                            className="bg-orange-600 hover:bg-orange-700"
                          >
                            Take Action
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
