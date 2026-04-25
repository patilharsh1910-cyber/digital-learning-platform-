import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Volume2,
  Settings,
  Maximize,
  CheckCircle,
} from "lucide-react";

export function VideoPlayerScreen() {
  const navigate = useNavigate();
  const { videoId } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQuality, setShowQuality] = useState(false);
  const [quality, setQuality] = useState<"low" | "medium" | "high">("low");
  const [progress, setProgress] = useState(35);

  const video = {
    title: "Linear Equations - Basics",
    titleMr: "रेषीय समीकरण - मूलभूत",
    duration: "15:45",
    subject: "Mathematics",
  };

  return (
    <div className="size-full bg-black flex flex-col">
      <div className="bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-10 p-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-white text-sm">{video.titleMr}</p>
            <p className="text-white/70 text-xs">{video.subject}</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-gray-900">
        <div className="w-full aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Play className="w-20 h-20 text-white/50 mx-auto mb-4" />
              <p className="text-white/70">Video Player</p>
              <p className="text-white/50 text-sm mt-2">Duration: {video.duration}</p>
            </div>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              {isPlaying ? (
                <Pause className="w-8 h-8 text-white" />
              ) : (
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              )}
            </div>
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-t from-black to-transparent p-4 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span>{Math.floor((progress / 100) * 945)} / 945s</span>
            <span className="flex items-center gap-1">
              <div
                className={`w-2 h-2 rounded-full ${
                  quality === "low"
                    ? "bg-yellow-500"
                    : quality === "medium"
                    ? "bg-blue-500"
                    : "bg-green-500"
                }`}
              ></div>
              {quality === "low" ? "Low Data" : quality === "medium" ? "Medium" : "High"} Quality
            </span>
          </div>
          <div className="relative h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="absolute h-full bg-blue-600 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button className="p-3 bg-white/10 rounded-full">
            <SkipBack className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-4 bg-blue-600 rounded-full"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1" fill="white" />
            )}
          </button>

          <button className="p-3 bg-white/10 rounded-full">
            <SkipForward className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button className="flex flex-col items-center gap-1 p-3 bg-green-600 rounded-xl">
            <Download className="w-5 h-5 text-white" />
            <span className="text-xs text-white">डाउनलोड</span>
          </button>

          <button
            onClick={() => setShowQuality(!showQuality)}
            className="flex flex-col items-center gap-1 p-3 bg-white/10 rounded-xl"
          >
            <Settings className="w-5 h-5 text-white" />
            <span className="text-xs text-white">Quality</span>
          </button>

          <button className="flex flex-col items-center gap-1 p-3 bg-white/10 rounded-xl">
            <Maximize className="w-5 h-5 text-white" />
            <span className="text-xs text-white">Fullscreen</span>
          </button>
        </div>

        {showQuality && (
          <div className="bg-gray-800 rounded-xl p-3 space-y-2">
            <p className="text-white text-sm mb-2">Select Quality / गुणवत्ता निवडा</p>
            {(["low", "medium", "high"] as const).map((q) => (
              <button
                key={q}
                onClick={() => {
                  setQuality(q);
                  setShowQuality(false);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-lg ${
                  quality === q ? "bg-blue-600" : "bg-gray-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      q === "low"
                        ? "bg-yellow-500"
                        : q === "medium"
                        ? "bg-blue-500"
                        : "bg-green-500"
                    }`}
                  ></div>
                  <span className="text-white capitalize">{q}</span>
                  {q === "low" && <span className="text-xs text-white/70">(Saves Data)</span>}
                </div>
                {quality === q && <CheckCircle className="w-5 h-5 text-white" />}
              </button>
            ))}
          </div>
        )}

        <div className="bg-blue-600/20 border border-blue-600 rounded-xl p-3">
          <p className="text-blue-300 text-sm text-center">
            💡 Downloaded videos work without internet
          </p>
        </div>
      </div>
    </div>
  );
}
