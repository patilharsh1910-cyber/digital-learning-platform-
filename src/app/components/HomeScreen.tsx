import { useNavigate } from "react-router";
import {
  BookOpen,
  Calculator,
  Beaker,
  Globe,
  Play,
  Download,
  TrendingUp,
  Settings,
  User,
  Volume2,
  Wifi,
  WifiOff,
} from "lucide-react";

export function HomeScreen() {
  const navigate = useNavigate();

  const subjects = [
    { id: "math", name: "गणित", nameEn: "Mathematics", icon: Calculator, color: "bg-blue-500" },
    { id: "science", name: "विज्ञान", nameEn: "Science", icon: Beaker, color: "bg-green-500" },
    { id: "social", name: "सामाजिक", nameEn: "Social Studies", icon: Globe, color: "bg-purple-500" },
    { id: "marathi", name: "मराठी", nameEn: "Marathi", icon: BookOpen, color: "bg-orange-500" },
  ];

  const continueCards = [
    { id: "1", subject: "Mathematics", lesson: "Algebra Basics", progress: 65 },
    { id: "2", subject: "Science", lesson: "Plant Biology", progress: 40 },
  ];

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-white/80 text-sm">नमस्कार / Hello</p>
              <p className="text-white text-lg">राज पाटील</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-3 bg-white/20 rounded-full">
              <WifiOff className="w-5 h-5 text-white" />
            </button>
            <button onClick={() => navigate("/settings")} className="p-3 bg-white/20 rounded-full">
              <Settings className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-white/90">
          <Volume2 className="w-5 h-5" />
          <p>Your Learning Journey / तुमचा शिकण्याचा प्रवास</p>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-gray-800">विषय / Subjects</h2>
            <button className="p-2 bg-blue-50 rounded-full">
              <Volume2 className="w-4 h-4 text-blue-600" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => navigate(`/course/${subject.id}`)}
                className="p-4 bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-xl hover:border-blue-300 transition-all"
              >
                <div className={`w-14 h-14 ${subject.color} rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                  <subject.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <p className="font-medium text-gray-800 text-center">{subject.name}</p>
                <p className="text-xs text-gray-500 text-center mt-1">{subject.nameEn}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-gray-800">पुन्हा सुरू करा / Continue Learning</h2>
            <button className="p-2 bg-green-50 rounded-full">
              <Volume2 className="w-4 h-4 text-green-600" />
            </button>
          </div>

          <div className="space-y-3">
            {continueCards.map((card) => (
              <button
                key={card.id}
                onClick={() => navigate(`/video/${card.id}`)}
                className="w-full p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Play className="w-6 h-6 text-white" fill="white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-800">{card.lesson}</p>
                    <p className="text-sm text-gray-500">{card.subject}</p>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${card.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/offline")}
            className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md"
          >
            <Download className="w-8 h-8 text-white mb-2" strokeWidth={2} />
            <p className="text-white font-medium">डाउनलोड</p>
            <p className="text-white/90 text-sm">Downloaded</p>
          </button>

          <button
            onClick={() => navigate("/progress")}
            className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-md"
          >
            <TrendingUp className="w-8 h-8 text-white mb-2" strokeWidth={2} />
            <p className="text-white font-medium">प्रगती</p>
            <p className="text-white/90 text-sm">Progress</p>
          </button>
        </div>
      </div>
    </div>
  );
}
