import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Volume2,
  TrendingUp,
  Award,
  Target,
  Calendar,
  Trophy,
  Star,
  CheckCircle,
} from "lucide-react";

export function ProgressDashboard() {
  const navigate = useNavigate();

  const subjects = [
    { name: "Mathematics", nameMr: "गणित", progress: 75, color: "bg-blue-500", lessons: 12, total: 16 },
    { name: "Science", nameMr: "विज्ञान", progress: 60, color: "bg-green-500", lessons: 9, total: 15 },
    { name: "Social Studies", nameMr: "सामाजिक", progress: 45, color: "bg-purple-500", lessons: 7, total: 12 },
    { name: "Marathi", nameMr: "मराठी", progress: 85, color: "bg-orange-500", lessons: 10, total: 12 },
  ];

  const recentQuizzes = [
    { subject: "Mathematics", score: 8, total: 10, date: "Today" },
    { subject: "Science", score: 7, total: 10, date: "Yesterday" },
    { subject: "Marathi", score: 9, total: 10, date: "2 days ago" },
  ];

  const achievements = [
    { icon: Trophy, title: "First Quiz", titleMr: "पहिली प्रश्नमंजुषा", color: "bg-yellow-500" },
    { icon: Star, title: "Week Streak", titleMr: "साप्ताहिक सातत्य", color: "bg-blue-500" },
    { icon: Award, title: "Top Scorer", titleMr: "सर्वोच्च गुण", color: "bg-purple-500" },
  ];

  const stats = [
    { label: "Total Time", labelMr: "एकूण वेळ", value: "24h 35m", icon: Calendar, color: "text-blue-600" },
    { label: "Videos Watched", labelMr: "पाहिलेले व्हिडिओ", value: "42", icon: CheckCircle, color: "text-green-600" },
    { label: "Quizzes Taken", labelMr: "प्रश्नमंजुषा", value: "18", icon: Target, color: "text-purple-600" },
  ];

  const overallProgress = Math.round(
    subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length
  );

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-orange-600 to-orange-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">प्रगती / Progress</h1>
            <p className="text-sm text-white/80">Track your learning journey</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="white"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${overallProgress * 2.51} 251`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl text-white font-bold">{overallProgress}%</span>
            </div>
          </div>
          <p className="text-white text-lg">Overall Progress</p>
          <p className="text-white/80 text-sm">एकूण प्रगती</p>
        </div>
      </div>

      <div className="flex-1 p-4 -mt-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-3 text-center">
              <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
              <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-600 mt-1">{stat.labelMr}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-gray-800">विषय प्रगती / Subject Progress</h2>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>

          <div className="space-y-4">
            {subjects.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{subject.nameMr}</p>
                    <p className="text-sm text-gray-500">{subject.name}</p>
                  </div>
                  <span className="text-sm font-medium text-gray-600">
                    {subject.lessons}/{subject.total} lessons
                  </span>
                </div>
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`absolute h-full ${subject.color} rounded-full transition-all`}
                    style={{ width: `${subject.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-gray-800">अलीकडील प्रश्नमंजुषा / Recent Quizzes</h2>
          </div>

          <div className="space-y-3">
            {recentQuizzes.map((quiz, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{quiz.subject}</p>
                  <p className="text-xs text-gray-500">{quiz.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-purple-600">
                    {quiz.score}/{quiz.total}
                  </p>
                  <p className="text-xs text-gray-500">Score</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-gray-800">उपलब्धी / Achievements</h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-xs font-medium text-gray-800">{achievement.titleMr}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-md p-6 text-center">
          <Trophy className="w-12 h-12 text-white mx-auto mb-3" />
          <p className="text-white text-lg font-medium mb-2">Keep Learning!</p>
          <p className="text-white/90 text-sm">शिकत राहा!</p>
        </div>
      </div>
    </div>
  );
}
