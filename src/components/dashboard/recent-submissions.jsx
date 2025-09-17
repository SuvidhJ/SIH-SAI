// components/dashboard/recent-submissions.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Video,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Calendar,
  Activity,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const submissions = [
  {
    id: 1,
    athlete: {
      name: "Arjun Sharma",
      age: 17,
      location: "Mumbai, Maharashtra",
      avatar: "/avatars/athlete1.jpg",
      registrationId: "SAI2024001",
    },
    tests: [
      // components/dashboard/recent-submissions.tsx (continued)
      { name: "Vertical Jump", status: "verified", score: 92, video: true },
      { name: "Shuttle Run", status: "verified", score: 88, video: true },
      { name: "Sit-ups", status: "pending", score: null, video: true },
      { name: "Endurance Run", status: "verified", score: 85, video: true },
    ],
    submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    overallScore: 88.3,
    status: "pending",
    flagged: false,
  },
  {
    id: 2,
    athlete: {
      name: "Priya Patel",
      age: 16,
      location: "Ahmedabad, Gujarat",
      avatar: "/avatars/athlete2.jpg",
      registrationId: "SAI2024002",
    },
    tests: [
      { name: "Vertical Jump", status: "verified", score: 78, video: true },
      { name: "Shuttle Run", status: "verified", score: 91, video: true },
      { name: "Sit-ups", status: "verified", score: 95, video: true },
      { name: "Endurance Run", status: "flagged", score: 72, video: true },
    ],
    submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    overallScore: 84.0,
    status: "review",
    flagged: true,
  },
  {
    id: 3,
    athlete: {
      name: "Rahul Singh",
      age: 18,
      location: "Chandigarh, Punjab",
      avatar: "/avatars/athlete3.jpg",
      registrationId: "SAI2024003",
    },
    tests: [
      { name: "Vertical Jump", status: "verified", score: 96, video: true },
      { name: "Shuttle Run", status: "verified", score: 94, video: true },
      { name: "Sit-ups", status: "verified", score: 98, video: true },
      { name: "Endurance Run", status: "verified", score: 93, video: true },
    ],
    submittedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    overallScore: 95.3,
    status: "verified",
    flagged: false,
  },
];

export default function RecentSubmissions({
  onAthleteClick,
  onVideoClick,
  searchQuery,
}) {
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const filteredSubmissions = submissions.filter(
    (sub) =>
      sub.athlete.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.athlete.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "review":
        return "bg-orange-100 text-orange-800";
      case "flagged":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-600 font-bold";
    if (score >= 75) return "text-yellow-600 font-medium";
    return "text-red-600";
  };

  return (
    <Card className="h-[600px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5 text-purple-600" />
            Recent Submissions
          </CardTitle>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            {filteredSubmissions.length} New
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <AnimatePresence>
            {filteredSubmissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="mb-4 last:mb-0"
              >
                <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar
                        className="cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all"
                        onClick={() => onAthleteClick(submission.athlete)}
                      >
                        <AvatarImage src={submission.athlete.avatar} />
                        <AvatarFallback>
                          {submission.athlete.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                          {submission.athlete.name}
                          {submission.flagged && (
                            <AlertTriangle className="w-4 h-4 text-orange-500" />
                          )}
                        </h4>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {submission.athlete.location}
                          </span>
                          <span>Age: {submission.athlete.age}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(submission.status)}>
                        {submission.status}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDistanceToNow(submission.submittedAt, {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {submission.tests.map((test, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-white rounded p-2"
                      >
                        <span className="text-sm text-gray-600">
                          {test.name}
                        </span>
                        <div className="flex items-center gap-2">
                          {test.score !== null ? (
                            <span
                              className={`text-sm ${getScoreColor(test.score)}`}
                            >
                              {test.score}
                            </span>
                          ) : (
                            <Clock className="w-3 h-3 text-gray-400" />
                          )}
                          {test.video && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0"
                              onClick={() =>
                                onVideoClick({
                                  ...test,
                                  athlete: submission.athlete,
                                })
                              }
                            >
                              <Eye className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        Overall Score:
                      </span>
                      <span
                        className={`font-semibold ${getScoreColor(
                          submission.overallScore
                        )}`}
                      >
                        {submission.overallScore}%
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onAthleteClick(submission.athlete)}
                      className="text-orange-600 hover:text-orange-700"
                    >
                      View Profile
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
