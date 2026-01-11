import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SideBar from "./Components/SideBar";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import ErrorPage from "./pages/error";
import LoginPage from "./pages/Login";
import Landing from "./pages/Landing";
import { Toaster } from "sonner";
import routes from "./routes";
import "./App.css";
import useTranslationStore from "./stores/LanguageStore";
import { useSidebarStore } from "./stores/SidebarStore";

function App() {
  const isLoginPage = useLocation().pathname === "/login";
  const { language } = useTranslationStore();
  const { isCollapsed } = useSidebarStore();

  return (
    <div style={{ fontFamily: "Cairo" }}>
      <Toaster position="top-right" richColors />
      <div
        className={`w-screen h-screen bg-[#E9EBEE] dark:bg-[#2E3643] overflow-y-auto overflow-hidden flex ${
          language === "ar" && "flex-row-reverse"
        }`}
      >
        {!isLoginPage && (
          <div
            className="transition-all duration-300 ease-out flex-shrink-0"
            style={{ width: isCollapsed ? 80 : 240 }}
          >
            <SideBar />
          </div>
        )}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div
            className="flex-1 overflow-y-auto content-scroll"
            style={{ direction: language === "ar" ? "rtl" : "ltr" }}
          >
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/404" element={<ErrorPage />} />
              <Route path="/" element={<Landing />} />
              <Route element={<ProtectedRoutes />}>
                {routes.map((route, index) => (
                  <Route
                    key={index}
                    path={route.path}
                    element={<route.component />}
                  />
                ))}
              </Route>
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
