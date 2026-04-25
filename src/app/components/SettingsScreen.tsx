import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Volume2,
  Globe,
  Bell,
  Download,
  Moon,
  User,
  HelpCircle,
  LogOut,
  CheckCircle,
  ChevronRight,
} from "lucide-react";

export function SettingsScreen() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<"marathi" | "english">("marathi");
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 p-6 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")} className="p-2 bg-white/20 rounded-full">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl text-white">सेटिंग्ज / Settings</h1>
            <p className="text-sm text-white/80">Customize your experience</p>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <Volume2 className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-white text-lg font-medium">राज पाटील</p>
              <p className="text-white/80 text-sm">Standard 8th • Student</p>
            </div>
            <button className="p-2 bg-white/20 rounded-full">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 -mt-4 space-y-4">
        <div className="bg-white rounded-2xl shadow-md p-4 space-y-1">
          <h2 className="text-lg text-gray-800 mb-3">प्राधान्यक्रम / Preferences</h2>

          <button
            onClick={() => setLanguage(language === "marathi" ? "english" : "marathi")}
            className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">भाषा / Language</p>
              <p className="text-sm text-gray-500">
                {language === "marathi" ? "मराठी (Marathi)" : "English"}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">सूचना / Notifications</p>
              <p className="text-sm text-gray-500">
                {notifications ? "Enabled / सक्षम" : "Disabled / अक्षम"}
              </p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-7 rounded-full transition-colors ${
                notifications ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                  notifications ? "translate-x-6" : "translate-x-1"
                } mt-1`}
              ></div>
            </button>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Moon className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">डार्क मोड / Dark Mode</p>
              <p className="text-sm text-gray-500">
                {darkMode ? "On / चालू" : "Off / बंद"}
              </p>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-7 rounded-full transition-colors ${
                darkMode ? "bg-purple-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-1"
                } mt-1`}
              ></div>
            </button>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-1">
          <h2 className="text-lg text-gray-800 mb-3">डेटा / Data Management</h2>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Download className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">स्वयं डाउनलोड / Auto Download</p>
              <p className="text-sm text-gray-500">
                {autoDownload ? "WiFi only / फक्त WiFi" : "Off / बंद"}
              </p>
            </div>
            <button
              onClick={() => setAutoDownload(!autoDownload)}
              className={`w-12 h-7 rounded-full transition-colors ${
                autoDownload ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                  autoDownload ? "translate-x-6" : "translate-x-1"
                } mt-1`}
              ></div>
            </button>
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Download className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">संचय व्यवस्थापन / Storage</p>
              <p className="text-sm text-gray-500">140 MB used / वापरले</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 space-y-1">
          <h2 className="text-lg text-gray-800 mb-3">माहिती / Information</h2>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">मदत आणि समर्थन / Help & Support</p>
              <p className="text-sm text-gray-500">Get assistance</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-800">आवृत्ती / Version</p>
              <p className="text-sm text-gray-500">v1.0.0</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="w-full flex items-center justify-center gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-xl hover:bg-red-100 transition-colors"
        >
          <LogOut className="w-5 h-5 text-red-600" />
          <span className="font-medium text-red-600">बाहेर पडा / Logout</span>
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-blue-800 text-sm mb-2">
            💡 Made for Rural Students
          </p>
          <p className="text-blue-600 text-xs">
            ग्रामीण विद्यार्थ्यांसाठी तयार केले
          </p>
        </div>
      </div>
    </div>
  );
}
