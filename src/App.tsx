import React, { useEffect } from "react";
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
  const { isCollapsed, isMobile, isMobileOpen, setIsMobile, setMobileOpen } = useSidebarStore();

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Close mobile sidebar when switching to desktop
      if (!mobile) {
        setMobileOpen(false);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [setIsMobile, setMobileOpen]);

  // Calculate sidebar width - on mobile, sidebar is always collapsed in the layout (hidden/overlay)
  const sidebarWidth = isMobile ? 0 : (isCollapsed ? 80 : 240);

  return (
    <div style={{ fontFamily: "Cairo" }}>
      <Toaster position="top-right" richColors />
      <div
        className={`w-screen h-screen bg-[#E9EBEE] dark:bg-[#2E3643] overflow-y-auto overflow-hidden flex ${
          language === "ar" && "flex-row-reverse"
        }`}
      >
        {!isLoginPage && (
          <>
            {/* Sidebar - on mobile it's fixed overlay, on desktop it takes space */}
            <div
              className={`transition-all duration-300 ease-out flex-shrink-0 ${
                isMobile ? "fixed z-50" : "relative"
              }`}
              style={{ width: isMobile ? "auto" : sidebarWidth }}
            >
              <SideBar />
            </div>
            
            {/* Mobile overlay backdrop */}
            {isMobile && isMobileOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
                onClick={() => setMobileOpen(false)}
              />
            )}
          </>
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
