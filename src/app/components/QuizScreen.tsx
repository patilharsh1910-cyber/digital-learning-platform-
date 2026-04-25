import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Volume2,
  CheckCircle,
  XCircle,
  Trophy,
} from "lucide-react";

export function QuizScreen() {
  const navigate = useNavigate();
  const { quizId } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

  const quiz = {
    title: "Chapter 1 Quiz",
    titleMr: "धडा १ प्रश्नमंजुषा",
    subject: "Mathematics",
    questions: [
      {
        id: 1,
        question: "What is 2 + 2?",
        questionMr: "२ + २ = ?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "What is 5 × 3?",
        questionMr: "५ × ३ = ?",
        options: ["12", "13", "15", "18"],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: "What is 10 - 7?",
        questionMr: "१० - ७ = ?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "What is 16 ÷ 4?",
        questionMr: "१६ ÷ ४ = ?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: "What is 7 + 8?",
        questionMr: "७ + ८ = ?",
        options: ["14", "15", "16", "17"],
        correctAnswer: 1,
      },
    ],
  };

  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswer = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === quiz.questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }

    setAnsweredQuestions([...answeredQuestions, currentQuestion]);

    setTimeout(() => {
      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 800);
  };

  const isAnswered = answeredQuestions.includes(currentQuestion);
  const isCorrect = isAnswered && selectedAnswer === quiz.questions[currentQuestion].correctAnswer;

  if (showResult) {
    const percentage = (score / totalQuestions) * 100;
    return (
      <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
        <div className="bg-gradient-to-b from-purple-600 to-purple-700 p-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/home")} className="p-2 bg-white/20 rounded-full">
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl text-white">Quiz Complete!</h1>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="w-full max-w-md space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-12 h-12 text-white" />
              </div>

              <h2 className="text-3xl text-gray-800 mb-2">
                {percentage >= 70 ? "शाब्बास! Excellent!" : percentage >= 50 ? "चांगले! Good!" : "Try Again!"}
              </h2>

              <div className="my-6">
                <div className="text-6xl font-bold text-purple-600 mb-2">
                  {score}/{totalQuestions}
                </div>
                <p className="text-gray-600">Correct Answers</p>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-6">
                <div
                  className={`h-full rounded-full ${
                    percentage >= 70
                      ? "bg-green-500"
                      : percentage >= 50
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-green-50 rounded-xl p-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{score}</p>
                  <p className="text-sm text-gray-600">Correct</p>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <XCircle className="w-6 h-6 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{totalQuestions - score}</p>
                  <p className="text-sm text-gray-600">Wrong</p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => navigate(`/course/${quiz.subject.toLowerCase()}`)}
                  className="w-full py-4 bg-purple-600 text-white rounded-xl"
                >
                  पुन्हा शिका / Review Lessons
                </button>
                <button
                  onClick={() => navigate("/home")}
                  className="w-full py-4 bg-gray-200 text-gray-800 rounded-xl"
                >
                  घर / Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = quiz.questions[currentQuestion];

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-purple-600 to-purple-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">{quiz.titleMr}</h1>
            <p className="text-sm text-white/80">{quiz.subject}</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-white/90">
            <span>Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-purple-600">Q{currentQuestion + 1}</span>
            </div>
            <div>
              <h2 className="text-xl text-gray-800 mb-2">{currentQ.questionMr}</h2>
              <p className="text-gray-600">{currentQ.question}</p>
            </div>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === currentQ.correctAnswer;
              const showCorrect = isAnswered && isCorrectOption;
              const showWrong = isAnswered && isSelected && !isCorrectOption;

              return (
                <button
                  key={index}
                  onClick={() => !isAnswered && setSelectedAnswer(index)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    showCorrect
                      ? "bg-green-50 border-green-500"
                      : showWrong
                      ? "bg-red-50 border-red-500"
                      : isSelected
                      ? "bg-purple-50 border-purple-500"
                      : "bg-white border-gray-200 hover:border-purple-300"
                  } ${isAnswered ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        showCorrect
                          ? "bg-green-500 border-green-500"
                          : showWrong
                          ? "bg-red-500 border-red-500"
                          : isSelected
                          ? "bg-purple-500 border-purple-500"
                          : "border-gray-300"
                      }`}
                    >
                      {showCorrect ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : showWrong ? (
                        <XCircle className="w-5 h-5 text-white" />
                      ) : (
                        <span
                          className={`text-sm font-medium ${
                            isSelected ? "text-white" : "text-gray-600"
                          }`}
                        >
                          {String.fromCharCode(65 + index)}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-lg ${
                        showCorrect || showWrong ? "font-medium" : ""
                      } ${
                        showCorrect
                          ? "text-green-700"
                          : showWrong
                          ? "text-red-700"
                          : "text-gray-800"
                      }`}
                    >
                      {option}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleAnswer}
            disabled={selectedAnswer === null || isAnswered}
            className="w-full py-4 bg-purple-600 text-white rounded-xl disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isAnswered ? (
              isCorrect ? "Correct! ✓" : "Try Again Next Time"
            ) : (
              "जमा करा / Submit Answer"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
