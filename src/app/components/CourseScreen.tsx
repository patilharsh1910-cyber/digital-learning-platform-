import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Play,
  FileText,
  ClipboardCheck,
  Download,
  Volume2,
  CheckCircle,
  Circle,
} from "lucide-react";

export function CourseScreen() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const [activeTab, setActiveTab] = useState<"videos" | "notes" | "quizzes">("videos");

  const courseName = courseId === "math" ? "गणित / Mathematics" : "विज्ञान / Science";

  const videos = [
    { id: "1", title: "Introduction to Algebra", titleMr: "बीजगणित परिचय", duration: "12:30", completed: true },
    { id: "2", title: "Linear Equations", titleMr: "रेषीय समीकरण", duration: "15:45", completed: true },
    { id: "3", title: "Quadratic Equations", titleMr: "द्विघाती समीकरण", duration: "18:20", completed: false },
    { id: "4", title: "Practice Problems", titleMr: "सराव समस्या", duration: "10:15", completed: false },
  ];

  const notes = [
    { id: "1", title: "Algebra Formulas", titleMr: "बीजगणित सूत्रे", pages: 8 },
    { id: "2", title: "Important Examples", titleMr: "महत्वाचे उदाहरणे", pages: 12 },
    { id: "3", title: "Quick Revision", titleMr: "द्रुत पुनरावृत्ती", pages: 5 },
  ];

  const quizzes = [
    { id: "1", title: "Chapter 1 Quiz", titleMr: "धडा १ प्रश्नमंजुषा", questions: 10, score: 8 },
    { id: "2", title: "Chapter 2 Quiz", titleMr: "धडा २ प्रश्नमंजुषा", questions: 15, score: null },
    { id: "3", title: "Final Test", titleMr: "अंतिम चाचणी", questions: 25, score: null },
  ];

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">{courseName}</h1>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex gap-2 bg-white/10 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "videos" ? "bg-white text-blue-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              <span>Videos</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("notes")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "notes" ? "bg-white text-blue-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <FileText className="w-5 h-5" />
              <span>Notes</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`flex-1 py-3 rounded-lg transition-colors ${
              activeTab === "quizzes" ? "bg-white text-blue-600" : "text-white"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <ClipboardCheck className="w-5 h-5" />
              <span>Quiz</span>
            </div>
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 -mt-4 space-y-3">
        {activeTab === "videos" && (
          <>
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => navigate(`/video/${video.id}`)}
                className="w-full bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Play className="w-7 h-7 text-white" fill="white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-800">{video.titleMr}</p>
                    <p className="text-sm text-gray-500">{video.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-gray-500">{video.duration}</span>
                      {video.completed && (
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-2 bg-green-50 rounded-full"
                  >
                    <Download className="w-5 h-5 text-green-600" />
                  </button>
                </div>
              </button>
            ))}
          </>
        )}

        {activeTab === "notes" && (
          <>
            {notes.map((note) => (
              <button
                key={note.id}
                className="w-full bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-800">{note.titleMr}</p>
                    <p className="text-sm text-gray-500">{note.title}</p>
                    <p className="text-xs text-gray-400 mt-2">{note.pages} pages</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-2 bg-green-50 rounded-full"
                  >
                    <Download className="w-5 h-5 text-green-600" />
                  </button>
                </div>
              </button>
            ))}
          </>
        )}

        {activeTab === "quizzes" && (
          <>
            {quizzes.map((quiz) => (
              <button
                key={quiz.id}
                onClick={() => navigate(`/quiz/${quiz.id}`)}
                className="w-full bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <ClipboardCheck className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-800">{quiz.titleMr}</p>
                    <p className="text-sm text-gray-500">{quiz.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-gray-500">{quiz.questions} questions</span>
                      {quiz.score !== null && (
                        <span className="text-xs text-green-600 font-medium">
                          Score: {quiz.score}/{quiz.questions}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-blue-600">
                    {quiz.score !== null ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </div>
                </div>
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
