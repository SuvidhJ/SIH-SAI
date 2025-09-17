// app/dashboard/page.tsx
"use client";

import type { Athlete, Videot } from "@/types/dashboard";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
// import {
//   BarChart3,
//   Users,
//   TrendingUp,
//   MapPin,
//   Activity,
//   Trophy,
//   AlertCircle,
//   Download,
//   Filter,
//   Search,
//   ChevronRight,
//   Eye,
//   CheckCircle,
//   XCircle,
//   Clock,
//   Zap,
//   Target,
//   Medal,
//   Flag,
//   UserCheck,
//   Video,
//   Brain,
//   Shield,
//   Smartphone,
//   Wifi,
//   WifiOff,
//   Globe,
//   Calendar,
//   ArrowUpRight,
//   ArrowDownRight,
// } from "lucide-react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Separator } from "@/components/ui/separator";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { toast } from "sonner";
// import { cn } from "@/lib/utils";
import Sidebar from "@/components/dashboard/sidebar";
import TopBar from "@/components/dashboard/topbar";
import StatsOverview from "@/components/dashboard/stats-overview";
import AthleteMap from "@/components/dashboard/athlete-map";
import PerformanceAnalytics from "@/components/dashboard/performance-analytics";
import RecentSubmissions from "@/components/dashboard/recent-submissions";
import TalentPipeline from "@/components/dashboard/talent-pipeline";
import AIInsights from "@/components/dashboard/ai-insights";
import VideoReviewModal from "@/components/dashboard/video-review-modal";
import AthleteProfileModal from "@/components/dashboard/athlete-profile-modal";
import BenchmarkComparison from "@/components/dashboard/benchmark-comparison";
import CheatDetectionAlerts from "@/components/dashboard/cheat-detection-alerts";
import ExportReports from "@/components/dashboard/export-reports";

export default function Dashboard() {
  const [selectedView, setSelectedView] = useState("overview");
  const [dateRange, setDateRange] = useState("7d");
  const [selectedState, setSelectedState] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Videot | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  return (
    <div className="flex h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <Sidebar selectedView={selectedView} onViewChange={setSelectedView} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {selectedView === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                      Talent Assessment Dashboard
                    </h1>
                    <p className="text-gray-600 mt-1">
                      Discover India&apos;s next sporting champions
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Select
                      value={selectedState}
                      onValueChange={setSelectedState}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select State" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All States</SelectItem>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="punjab">Punjab</SelectItem>
                        <SelectItem value="haryana">Haryana</SelectItem>
                      </SelectContent>
                    </Select>
                    <ExportReports />
                  </div>
                </div>

                <StatsOverview dateRange={dateRange} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <AthleteMap selectedState={selectedState} />
                  <PerformanceAnalytics />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <RecentSubmissions
                      onAthleteClick={setSelectedAthlete}
                      onVideoClick={setSelectedVideo}
                      searchQuery={searchQuery}
                    />
                  </div>
                  <div>
                    <AIInsights />
                  </div>
                </div>
              </motion.div>
            )}

            {selectedView === "athletes" && (
              <motion.div
                key="athletes"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <TalentPipeline
                  searchQuery={searchQuery}
                  selectedState={selectedState}
                  onAthleteClick={setSelectedAthlete}
                />
              </motion.div>
            )}

            {selectedView === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <BenchmarkComparison />
              </motion.div>
            )}

            {selectedView === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <CheatDetectionAlerts />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {selectedVideo && (
        <VideoReviewModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}

      {selectedAthlete && (
        <AthleteProfileModal
          athlete={selectedAthlete}
          onClose={() => setSelectedAthlete(null)}
        />
      )}
    </div>
  );
}
