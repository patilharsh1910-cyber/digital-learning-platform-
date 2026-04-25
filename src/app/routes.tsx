import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { CourseScreen } from "./components/CourseScreen";
import { VideoPlayerScreen } from "./components/VideoPlayerScreen";
import { OfflineContentScreen } from "./components/OfflineContentScreen";
import { QuizScreen } from "./components/QuizScreen";
import { ProgressDashboard } from "./components/ProgressDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { SettingsScreen } from "./components/SettingsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/course/:courseId",
    Component: CourseScreen,
  },
  {
    path: "/video/:videoId",
    Component: VideoPlayerScreen,
  },
  {
    path: "/offline",
    Component: OfflineContentScreen,
  },
  {
    path: "/quiz/:quizId",
    Component: QuizScreen,
  },
  {
    path: "/progress",
    Component: ProgressDashboard,
  },
  {
    path: "/teacher",
    Component: TeacherDashboard,
  },
  {
    path: "/settings",
    Component: SettingsScreen,
  },
]);
