import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Volume2,
  Upload,
  Users,
  BookOpen,
  TrendingUp,
  Plus,
  Video,
  FileText,
  ClipboardCheck,
  Eye,
  Settings,
} from "lucide-react";

export function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"overview" | "upload" | "students">("overview");

  const stats = [
    { label: "Total Students", labelMr: "एकूण विद्यार्थी", value: "156", icon: Users, color: "bg-blue-500" },
    { label: "Active Classes", labelMr: "सक्रिय वर्ग", value: "8", icon: BookOpen, color: "bg-green-500" },
    { label: "Content Uploaded", labelMr: "अपलोड केलेले", value: "42", icon: Upload, color: "bg-purple-500" },
  ];

  const recentContent = [
    { id: "1", title: "Algebra Basics", type: "Video", subject: "Mathematics", views: 45, date: "Today" },
    { id: "2", title: "Plant Biology", type: "Video", subject: "Science", views: 38, date: "Yesterday" },
    { id: "3", title: "History Notes", type: "Notes", subject: "Social", views: 52, date: "2 days ago" },
  ];

  const topStudents = [
    { name: "राज पाटील", score: 95, progress: 85 },
    { name: "प्रिया देशमुख", score: 92, progress: 80 },
    { name: "अमित कुलकर्णी", score: 88, progress: 75 },
    { name: "स्नेहा जाधव", score: 85, progress: 70 },
  ];

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-green-600 to-green-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/login")} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">शिक्षक डॅशबोर्ड / Teacher Dashboard</h1>
            <p className="text-sm text-white/80">Manage content and track students</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex gap-2 bg-white/10 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "overview" ? "bg-white text-green-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span>Overview</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("upload")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "upload" ? "bg-white text-green-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Upload className="w-5 h-5" />
              <span>Upload</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "students" ? "bg-white text-green-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Users className="w-5 h-5" />
              <span>Students</span>
            </div>
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 -mt-4 space-y-4">
        {activeTab === "overview" && (
          <>
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-3 text-center">
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                  <p className="text-xs text-gray-600 mt-1">{stat.labelMr}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg text-gray-800">अलीकडे अपलोड / Recent Content</h2>
                <button className="p-2 bg-green-50 rounded-lg">
                  <Volume2 className="w-4 h-4 text-green-600" />
                </button>
              </div>

              <div className="space-y-3">
                {recentContent.map((content) => (
                  <div key={content.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className={`w-12 h-12 ${content.type === "Video" ? "bg-blue-500" : "bg-orange-500"} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      {content.type === "Video" ? (
                        <Video className="w-6 h-6 text-white" />
                      ) : (
                        <FileText className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{content.title}</p>
                      <p className="text-xs text-gray-500">{content.subject} • {content.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">{content.views}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg text-gray-800">शीर्ष विद्यार्थी / Top Students</h2>
              </div>

              <div className="space-y-3">
                {topStudents.map((student, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{student.name}</p>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">{student.score}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "upload" && (
          <>
            <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
              <h2 className="text-lg text-gray-800 text-center">नवीन सामग्री अपलोड / Upload Content</h2>

              <div className="space-y-3">
                <button className="w-full p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <Video className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">व्हिडिओ अपलोड करा</p>
                      <p className="text-white/80 text-sm">Upload Video Lesson</p>
                    </div>
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                </button>

                <button className="w-full p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">नोट्स अपलोड करा</p>
                      <p className="text-white/80 text-sm">Upload Study Notes</p>
                    </div>
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                </button>

                <button className="w-full p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <ClipboardCheck className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">प्रश्नमंजुषा तयार करा</p>
                      <p className="text-white/80 text-sm">Create Quiz</p>
                    </div>
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                </button>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-blue-800 text-sm text-center">
                💡 Tip: Use low-quality videos to help students save data
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4">
              <h3 className="font-medium text-gray-800 mb-3">Upload Guidelines</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Keep videos under 20 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Provide content in Marathi and English</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Include audio explanations for better understanding</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Use simple language for rural students</span>
                </li>
              </ul>
            </div>
          </>
        )}

        {activeTab === "students" && (
          <>
            <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg text-gray-800">विद्यार्थी यादी / Student List</h2>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-800">156</span>
                </div>
              </div>

              <div className="space-y-3">
                {[...topStudents, ...topStudents].slice(0, 8).map((student, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-medium">{student.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{student.name}</p>
                      <p className="text-xs text-gray-500">Standard 8th • Active</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-800">{student.progress}%</p>
                      <p className="text-xs text-gray-500">Progress</p>
                    </div>
                    <button className="p-2 bg-blue-50 rounded-lg">
                      <Eye className="w-4 h-4 text-blue-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-md p-6 text-center">
              <Users className="w-12 h-12 text-white mx-auto mb-3" />
              <p className="text-white text-lg font-medium mb-2">Empowering Rural Education</p>
              <p className="text-white/90 text-sm">ग्रामीण शिक्षणाला सशक्त करत आहोत</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
