import { useEffect } from "react";
import { useNavigate } from "react-router";
import { BookOpen, Sparkles } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="size-full bg-gradient-to-b from-blue-500 to-blue-600 flex flex-col items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl"></div>
          <div className="relative bg-white rounded-full p-8">
            <BookOpen className="w-20 h-20 text-blue-600" strokeWidth={2} />
          </div>
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-4xl text-white tracking-tight">
            ग्रामीण शिक्षण
          </h1>
          <p className="text-xl text-white/90">
            Rural Learning Platform
          </p>
        </div>

        <div className="flex items-center gap-2 text-white/90 mt-4">
          <Sparkles className="w-5 h-5" />
          <p className="text-lg">Learn Anytime, Anywhere</p>
        </div>

        <div className="mt-8">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
