import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Play,
  FileText,
  Download,
  Volume2,
  Trash2,
  HardDrive,
  WifiOff,
} from "lucide-react";

export function OfflineContentScreen() {
  const navigate = useNavigate();

  const downloadedVideos = [
    { id: "1", title: "Introduction to Algebra", titleMr: "बीजगणित परिचय", size: "45 MB", subject: "Mathematics" },
    { id: "2", title: "Linear Equations", titleMr: "रेषीय समीकरण", size: "52 MB", subject: "Mathematics" },
    { id: "3", title: "Plant Biology", titleMr: "वनस्पती जीवशास्त्र", size: "38 MB", subject: "Science" },
  ];

  const downloadedNotes = [
    { id: "1", title: "Algebra Formulas", titleMr: "बीजगणित सूत्रे", size: "2 MB", pages: 8 },
    { id: "2", title: "Science Notes", titleMr: "विज्ञान नोट्स", size: "3 MB", pages: 12 },
  ];

  const totalStorage = 140;
  const usedStorage = 140;

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-green-600 to-green-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">डाउनलोड केलेले / Downloaded</h1>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <WifiOff className="w-6 h-6 text-white" />
            <div className="flex-1">
              <p className="text-white text-sm">Offline Mode Active</p>
              <p className="text-white/80 text-xs">All content available without internet</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HardDrive className="w-5 h-5 text-white" />
            <div className="flex-1">
              <div className="flex justify-between text-xs text-white mb-1">
                <span>Storage Used</span>
                <span>{usedStorage} / 512 MB</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${(usedStorage / 512) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 -mt-4 space-y-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-800">व्हिडिओ / Videos</h2>
            <span className="text-sm text-gray-500">{downloadedVideos.length} videos</span>
          </div>

          <div className="space-y-3">
            {downloadedVideos.map((video) => (
              <div
                key={video.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <button
                  onClick={() => navigate(`/video/${video.id}`)}
                  className="flex-1 flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Play className="w-6 h-6 text-white" fill="white" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-medium text-gray-800 text-sm">{video.titleMr}</p>
                    <p className="text-xs text-gray-500">{video.subject}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Download className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-gray-500">{video.size}</span>
                    </div>
                  </div>
                </button>
                <button className="p-2 bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-800">नोट्स / Notes</h2>
            <span className="text-sm text-gray-500">{downloadedNotes.length} files</span>
          </div>

          <div className="space-y-3">
            {downloadedNotes.map((note) => (
              <div
                key={note.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <button className="flex-1 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-medium text-gray-800 text-sm">{note.titleMr}</p>
                    <p className="text-xs text-gray-500">{note.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Download className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-gray-500">{note.size} • {note.pages} pages</span>
                    </div>
                  </div>
                </button>
                <button className="p-2 bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-800 text-sm text-center">
            💡 Tip: Download content when connected to WiFi to save mobile data
          </p>
        </div>
      </div>
    </div>
  );
}
