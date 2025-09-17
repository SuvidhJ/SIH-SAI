// components/dashboard/video-review-modal.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
// components/dashboard/video-review-modal.tsx (continued)
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Brain,
  Activity,
  Timer,
  Ruler,
  Target,
  Shield,
  Camera,
  Maximize2,
} from "lucide-react";
import ReactPlayer from "react-player";

export default function VideoReviewModal({ video, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [reviewNotes, setReviewNotes] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("pending");

  const aiAnalysis = {
    authenticity: 94,
    techniqueScore: 87,
    anomaliesDetected: 0,
    keyMetrics: {
      jumpHeight: "68.5 cm",
      reactionTime: "0.23s",
      consistency: "92%",
      formAccuracy: "88%",
    },
    flags: [],
  };

  const handleVerify = (status) => {
    setVerificationStatus(status);
    // API call to update status
    toast.success(
      `Video ${status === "verified" ? "verified" : "flagged"} successfully`
    );
  };

  return (
    <Dialog open={!!video} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-6xl h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5 text-purple-600" />
              <span>
                {video?.name} - {video?.athlete?.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant={
                  verificationStatus === "verified" ? "success" : "secondary"
                }
              >
                {verificationStatus}
              </Badge>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Video Player Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
              <ReactPlayer
                url="/sample-athlete-video.mp4"
                playing={isPlaying}
                controls={false}
                width="100%"
                height="100%"
                onProgress={({ playedSeconds }) =>
                  setPlayedSeconds(playedSeconds)
                }
                onDuration={setDuration}
              />

              {/* Custom Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <Progress
                  value={(playedSeconds / duration) * 100}
                  className="mb-3 h-1"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                      onClick={() => {
                        setPlayedSeconds(0);
                        setIsPlaying(false);
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    <span className="text-white text-sm">
                      {Math.floor(playedSeconds)}s / {Math.floor(duration)}s
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Review Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Review Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Review Notes
                  </label>
                  <Textarea
                    placeholder="Add your observations..."
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => handleVerify("verified")}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Verify Performance
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-orange-600 text-orange-600 hover:bg-orange-50"
                    onClick={() => handleVerify("flagged")}
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Flag for Review
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
                    onClick={() => handleVerify("rejected")}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Analysis Section */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  AI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="metrics" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="metrics">Metrics</TabsTrigger>
                    <TabsTrigger value="verification">Verification</TabsTrigger>
                  </TabsList>

                  <TabsContent value="metrics" className="space-y-4 mt-4">
                    {Object.entries(aiAnalysis.keyMetrics).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between"
                        >
                          <span className="text-sm text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <span className="font-semibold">{value}</span>
                        </div>
                      )
                    )}
                  </TabsContent>

                  <TabsContent value="verification" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">
                            Authenticity Score
                          </span>
                          <span className="text-sm font-semibold">
                            {aiAnalysis.authenticity}%
                          </span>
                        </div>
                        <Progress
                          value={aiAnalysis.authenticity}
                          className="h-2"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">
                            Technique Score
                          </span>
                          <span className="text-sm font-semibold">
                            {aiAnalysis.techniqueScore}%
                          </span>
                        </div>
                        <Progress
                          value={aiAnalysis.techniqueScore}
                          className="h-2"
                        />
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-green-600">
                        <Shield className="w-4 h-4" />
                        <span className="text-sm">No anomalies detected</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">Video metadata verified</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <Activity className="w-4 h-4" />
                        <span className="text-sm">
                          Movement patterns normal
                        </span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Test Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Test Type</span>
                  <Badge>{video?.name}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Recorded</span>
                  <span className="text-sm">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Device</span>
                  <span className="text-sm">OnePlus 9 Pro</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">App Version</span>
                  <span className="text-sm">v2.1.4</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
