import { useState } from "react";
import { useNavigate } from "react-router";
import { BookOpen, Phone, ArrowRight, Volume2 } from "lucide-react";

export function LoginScreen() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isTeacher, setIsTeacher] = useState(false);

  const handleLogin = () => {
    if (phoneNumber.length >= 10) {
      if (isTeacher) {
        navigate("/teacher");
      } else {
        navigate("/home");
      }
    }
  };

  return (
    <div className="size-full bg-white flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-blue-500 to-blue-600 p-6 pb-12">
        <div className="flex items-center gap-3">
          <BookOpen className="w-10 h-10 text-white" strokeWidth={2} />
          <div>
            <h1 className="text-2xl text-white">ग्रामीण शिक्षण</h1>
            <p className="text-sm text-white/90">Rural Learning</p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl text-gray-800">स्वागत आहे / Welcome</h2>
            <p className="text-gray-600">आपला मोबाईल नंबर टाका</p>
            <div className="flex items-center justify-center gap-2">
              <button className="p-2 bg-blue-50 rounded-full">
                <Volume2 className="w-5 h-5 text-blue-600" />
              </button>
              <p className="text-sm text-gray-500">Enter mobile number</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-500">
                <Phone className="w-5 h-5" />
                <span>+91</span>
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="मोबाईल नंबर / Mobile Number"
                className="w-full pl-20 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500"
                maxLength={10}
              />
            </div>

            <div className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-xl">
              <button
                onClick={() => setIsTeacher(false)}
                className={`flex-1 py-3 rounded-lg transition-colors ${
                  !isTeacher
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                <div className="text-center">
                  <p className="font-medium">विद्यार्थी</p>
                  <p className="text-sm">Student</p>
                </div>
              </button>
              <button
                onClick={() => setIsTeacher(true)}
                className={`flex-1 py-3 rounded-lg transition-colors ${
                  isTeacher
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                <div className="text-center">
                  <p className="font-medium">शिक्षक</p>
                  <p className="text-sm">Teacher</p>
                </div>
              </button>
            </div>

            <button
              onClick={handleLogin}
              disabled={phoneNumber.length < 10}
              className="w-full py-4 bg-blue-600 text-white rounded-xl flex items-center justify-center gap-3 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <span className="text-lg">लॉगिन / Login</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-500">
              By logging in, you agree to our Terms & Conditions
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-600">No Internet Required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
