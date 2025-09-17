// components/dashboard/sidebar.tsx
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Shield,
  Settings,
  Trophy,
  Brain,
  Video,
  MapPin,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "athletes", label: "Athletes", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "security", label: "Security", icon: Shield },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ selectedView, onViewChange }) {
  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 bg-white border-r border-gray-200 shadow-lg"
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-green-500 rounded-lg flex items-center justify-center">
            <Trophy className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">SAI Dashboard</h2>
            <p className="text-xs text-gray-500">Talent Assessment</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                selectedView === item.id
                  ? "bg-gradient-to-r from-orange-100 to-green-100 text-orange-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <Separator className="my-6" />

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-orange-50 to-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-sm">AI Status</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-600">
                All systems operational
              </span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-sm">Live Activity</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Active Sessions</span>
                <span className="font-medium">1,247</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Processing Queue</span>
                <span className="font-medium">89</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
