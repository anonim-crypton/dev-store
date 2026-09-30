"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  FolderKanban,
  Download,
  Heart,
  Settings,
  Bell,
  Moon,
  Sun,
  ChevronDown,
  ChevronRight,
  Monitor,
  Laptop,
  Terminal,
  Layers,
  Bookmark,
  Clock,
  Flame,
  ArrowRight,
  TrendingUp,
  Users,
  Star,
  Copy,
  Check,
  User,
  LogOut,
  Mail,
  Lock,
  ArrowLeft,
  ArrowUpRight,
  Package,
  FileText,
  Code,
  Globe
} from "lucide-react";
import { Spinner } from "@/components/ui/spinner-1";
import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock-shadcnui";
import { ButtonColorful } from "@/components/ui/button-colorful";
import { NativeTabs } from "@/components/ui/native-tabs-shadcnui";
import { Card, CardContent } from "@/components/ui/card";
import DownloadButton from "@/components/ui/button-download";

const supportedPlatforms = [
  { name: "Windows", Icon: Monitor },
  { name: "macOS", Icon: Laptop },
  { name: "Linux", Icon: Terminal },
] as const;

const renderPlatformIcon = (name: string, size = 14) => {
  if (name === "Windows") {
    return <img src="https://www.vectorlogo.zone/logos/microsoft/microsoft-icon.svg" alt="Windows" className="inline-block object-contain" style={{ width: size, height: size }} />;
  }
  if (name === "macOS") {
    return (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="inline-block object-contain text-slate-900 dark:text-white fill-current" style={{ width: size, height: size }}>
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
      </svg>
    );
  }
  if (name === "Linux") {
    return (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="inline-block object-contain text-slate-900 dark:text-white fill-current" style={{ width: size, height: size }}>
        <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/>
      </svg>
    );
  }
  return <Icon aria-hidden="true" size={size} />;
};


export default function DevStoreDashboard() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [productsOpen, setProductsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("Home");
  const [installCommandStatus, setInstallCommandStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  // Authentication State
  const [currentView, setCurrentView] = useState<"dashboard" | "auth">("dashboard");
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "Anonym", email: "", role: "Developer" });
  const [authToken, setAuthToken] = useState("");

  // Loading State (Pure Spinner without background box or text)
  const [isLoading, setIsLoading] = useState(false);

  // Download & Platform Dropdown state for Trending Components
  const [downloadingItems, setDownloadingItems] = useState<{ [key: string]: { status: "idle" | "downloading" | "downloaded" | "complete"; progress: number } }>({});
  const [platformDropdown, setPlatformDropdown] = useState<string | null>(null);

  // Auth Form Inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // Dropdown for Account
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const handleStartDownload = (itemName: string, platform: string) => {
    setPlatformDropdown(null);
    setDownloadingItems(prev => ({ ...prev, [itemName]: { status: "downloading", progress: 0 } }));

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 25;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setDownloadingItems(prev => ({ ...prev, [itemName]: { status: "downloaded", progress: 100 } }));
        setTimeout(() => {
          setDownloadingItems(prev => ({ ...prev, [itemName]: { status: "complete", progress: 100 } }));
          setTimeout(() => {
            setDownloadingItems(prev => ({ ...prev, [itemName]: { status: "idle", progress: 0 } }));
          }, 1000);
        }, 1500);
      } else {
        setDownloadingItems(prev => ({ ...prev, [itemName]: { status: "downloading", progress: currentProgress } }));
      }
    }, 300);
  };

  // Helper to generate encrypted JWT-like token
  const generateEncryptedToken = (userEmail: string) => {
    const timestamp = Date.now();
    const randomSalt = Math.random().toString(36).substring(2, 10);
    const payload = btoa(`${userEmail}:${timestamp}:${randomSalt}`);
    return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${payload}.sig_${randomSalt}`;
  };

  // Restore auth session & URL token from localStorage on refresh
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("devstore_user");
      const savedToken = localStorage.getItem("devstore_token");

      if (savedUser && savedToken) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setAuthToken(savedToken);
        setIsLoggedIn(true);

        // Keep URL as /dashboard/<token> on refresh
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `/dashboard/${savedToken}`);
        }
      }
    } catch (e) {
      // Ignore
    }
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = () => {
      setAccountDropdownOpen(false);
      setPlatformDropdown(null);
    };
    if (accountDropdownOpen || platformDropdown) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => {
      window.removeEventListener("click", handleClickOutside);
    };
  }, [accountDropdownOpen, platformDropdown]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const triggerLoading = (onComplete: () => void) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, 3000); // 3 seconds pure spinner
  };

  const loginUserSession = (userData: { name: string; email: string; role: string }) => {
    const token = generateEncryptedToken(userData.email || "user@devstore.io");

    triggerLoading(() => {
      setUser(userData);
      setAuthToken(token);
      setIsLoggedIn(true);
      setCurrentView("dashboard");

      // Save session to localStorage for refresh persistence
      try {
        localStorage.setItem("devstore_user", JSON.stringify(userData));
        localStorage.setItem("devstore_token", token);
      } catch (e) {}

      // Update browser URL to http://localhost:3000/dashboard/<encrypted_token>
      if (typeof window !== "undefined") {
        window.history.pushState(null, "", `/dashboard/${token}`);
      }
    });
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = authMode === "register" && name ? name : email.split("@")[0] || "User";
    loginUserSession({ name: displayName, email: email, role: "Developer" });
  };

  const processRealGoogleUser = (realEmail: string) => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    const randomUsername = `User${randomNum}`;
    loginUserSession({ name: randomUsername, email: realEmail, role: "Developer" });
  };

  const handleGoogleAuthClick = () => {
    const clientId = "1021594655516-rcljhmqa5sodir2j1tjieganhdclfleu.apps.googleusercontent.com";
    const redirectUri = window.location.origin;
    const scope = "email profile";
    const googleOAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&response_type=token&scope=${encodeURIComponent(scope)}`;

    const width = 500;
    const height = 600;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const popup = window.open(
      googleOAuthUrl,
      "Google Sign In",
      `width=${width},height=${height},top=${top},left=${left}`
    );

    const checkPopup = setInterval(() => {
      try {
        if (!popup || popup.closed) {
          clearInterval(checkPopup);
        } else if (popup.location.href.includes("access_token")) {
          const hash = popup.location.hash;
          popup.close();
          clearInterval(checkPopup);

          const params = new URLSearchParams(hash.substring(1));
          const accessToken = params.get("access_token");

          if (accessToken) {
            fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
              headers: { Authorization: `Bearer ${accessToken}` },
            })
              .then((res) => res.json())
              .then((googleUser) => {
                processRealGoogleUser(googleUser.email || "google_user@gmail.com");
              })
              .catch(() => {
                processRealGoogleUser("user.google@gmail.com");
              });
          }
        }
      } catch (e) {}
    }, 500);
  };

  const handleLogout = () => {
    setAccountDropdownOpen(false);
    triggerLoading(() => {
      setIsLoggedIn(false);
      setCurrentView("dashboard");
      setUser({ name: "Anonym", email: "", role: "Developer" });
      setAuthToken("");

      try {
        localStorage.removeItem("devstore_user");
        localStorage.removeItem("devstore_token");
      } catch (e) {}

      if (typeof window !== "undefined") {
        window.history.pushState(null, "", "/");
      }
    });
  };

  const isDark = theme === "dark";

  if (currentView === "auth") {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center p-6 font-sans selection:bg-indigo-500 selection:text-white relative transition-colors duration-300 ${
        isDark ? "bg-[#07080c] text-slate-100" : "bg-[#f8fafc] text-slate-900"
      }`}>

        {isLoading && (
          <div className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
            <Spinner size={36} color="#ffffff" />
          </div>
        )}

        <div className={`w-full max-w-md border rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden transition-colors ${
          isDark ? "bg-[#12131a] border-slate-800/80" : "bg-white border-slate-200"
        }`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/30">
                  &lt;/&gt;
                </div>
                <span className={`font-bold text-lg tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>DevStore</span>
              </div>
              <button
                onClick={() => setCurrentView("dashboard")}
                className={`text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                  isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <ArrowLeft size={14} /> Back to Home
              </button>
            </div>

            <div className={`grid grid-cols-2 p-1 rounded-2xl border ${
              isDark ? "bg-[#090a0f] border-slate-800" : "bg-slate-100 border-slate-200"
            }`}>
              <button
                onClick={() => setAuthMode("login")}
                className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  authMode === "login"
                    ? "bg-indigo-600 text-white shadow-md"
                    : isDark ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Kirish (Login)
              </button>
              <button
                onClick={() => setAuthMode("register")}
                className={`py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  authMode === "register"
                    ? "bg-indigo-600 text-white shadow-md"
                    : isDark ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Ro'yxatdan o'tish
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === "register" && (
                <div className="space-y-1.5">
                  <label className={`text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    To'liq ism (Name) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ismingizni kiriting"
                      className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 ${
                        isDark
                          ? "bg-[#0a0b10] border-slate-700/60 text-slate-200 placeholder:text-slate-600"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className={`text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Email manzil <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 ${
                      isDark
                        ? "bg-[#0a0b10] border-slate-700/60 text-slate-200 placeholder:text-slate-600"
                        : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={`text-xs font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Parol (Password) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 ${
                      isDark
                        ? "bg-[#0a0b10] border-slate-700/60 text-slate-200 placeholder:text-slate-600"
                        : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400"
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{ borderRadius: '50px' }}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all mt-2 cursor-pointer"
              >
                {authMode === "login" ? "Tizimga kirish" : "Ro'yxatdan o'tish"}
              </button>

              <div className="relative flex py-2 items-center">
                <div className={`flex-grow border-t ${isDark ? "border-slate-800" : "border-slate-200"}`}></div>
                <span className="flex-shrink mx-4 text-slate-500 text-xs">yoki</span>
                <div className={`flex-grow border-t ${isDark ? "border-slate-800" : "border-slate-200"}`}></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleAuthClick}
                style={{ borderRadius: '50px' }}
                className={`w-full py-2.5 px-4 border font-medium text-sm flex items-center justify-center gap-3 transition-all shadow-sm cursor-pointer ${
                  isDark
                    ? "bg-[#0a0b10] hover:bg-[#1a1b26] border-slate-700/60 text-slate-200"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-900"
                }`}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.2v3.15C3.17 21.31 7.22 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.39-1.49-.39-2.24s.14-1.52.39-2.24V6.61H1.2C.43 8.16 0 9.99 0 12s.43 3.84 1.2 5.39l4.07-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.17 2.69 1.2 6.61l4.07 3.15c.95-2.85 3.6-4.96 6.73-4.96z"/>
                </svg>
                <span>Sign up with Google</span>
              </button>
            </form>
          </>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen flex font-sans selection:bg-indigo-500 selection:text-white overflow-hidden relative transition-colors duration-300 ${
      isDark ? "bg-[#07080c] text-slate-100" : "bg-[#f8fafc] text-slate-900"
    }`}>

      {isLoading && (
        <div className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
          <Spinner size={36} color="#ffffff" />
        </div>
      )}

      {/* 1. LEFT SIDEBAR (Non-scrollable) */}
      <aside className={`w-64 flex flex-col p-4 select-none shrink-0 h-full overflow-hidden border-r transition-colors ${
        isDark ? "bg-[#090a0f] border-slate-800/60" : "bg-white border-slate-200"
      }`}>
        <div className="space-y-6 flex-1">
          {/* Logo */}
          <div className="flex items-center gap-2 px-2 py-1">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/30">
              &lt;/&gt;
            </div>
            <span className={`font-bold text-lg tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>DevStore</span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2.5">
            <button
              onClick={() => setActiveTab("Home")}
              style={{ borderRadius: '50px' }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 font-medium text-sm transition-all cursor-pointer ${
                activeTab === "Home"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                  : isDark ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Home size={18} />
              <span>Home</span>
            </button>

            <div>
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                style={{ borderRadius: '50px' }}
                className={`w-full flex items-center justify-between px-3 py-2.5 font-medium text-sm transition-all cursor-pointer ${
                  isDark ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FolderKanban size={18} />
                  <span>Products</span>
                </div>
                {productsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>

              {productsOpen && (
                <div className={`pl-9 pr-2 py-1 space-y-1 mt-1 border-l ml-4 ${
                  isDark ? "border-slate-800/80" : "border-slate-200"
                }`}>
                  {["Dasturlash tillari", "Foydali dasturlar ", "Loyihalar ", "Kutubxonalar","Foydali komponentlar" ].map((item) => (
                    <button
                      key={item}
                      onClick={() => setActiveTab(item)}
                      style={{ borderRadius: '50px' }}
                      className={`w-full text-left px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        activeTab === item
                          ? "text-indigo-500 font-semibold bg-indigo-500/10"
                          : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveTab("Downloads")}
              style={{ borderRadius: '50px' }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 font-medium text-sm transition-all cursor-pointer ${
                activeTab === "Downloads" ? "bg-indigo-600 text-white" : isDark ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Download size={18} />
              <span>Downloads</span>
            </button>

            <button
              onClick={() => setActiveTab("Favorites")}
              style={{ borderRadius: '50px' }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 font-medium text-sm transition-all cursor-pointer ${
                activeTab === "Favorites" ? "bg-indigo-600 text-white" : isDark ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Heart size={18} />
              <span>Favorites</span>
            </button>

            <button
              onClick={() => setActiveTab("Settings")}
              style={{ borderRadius: '50px' }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 font-medium text-sm transition-all cursor-pointer ${
                activeTab === "Settings" ? "bg-indigo-600 text-white" : isDark ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* 2. MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">

        {/* Top Navbar */}
        <header className={`h-16 px-6 flex items-center justify-between shrink-0 border-b transition-colors ${
          isDark ? "bg-[#090a0f] border-slate-800/60" : "bg-white border-slate-200"
        }`}>
          <div>
            <ExpandingSearchDock isDark={isDark} />
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? "Light rejimga o'tish" : "Dark rejimga o'tish"}
              style={{ borderRadius: '60px' }}
              className={`relative flex items-center p-1 w-[72px] h-9 transition-colors cursor-pointer ${
                isDark ? "bg-[#12131a] border border-slate-800" : "bg-slate-200 border border-slate-300"
              }`}
            >
              <div
                className={`absolute w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 shadow-md ${
                  isDark
                    ? "translate-x-0 bg-[#27272a] text-white"
                    : "translate-x-9 bg-white text-amber-500"
                }`}
              >
                {isDark ? <Moon size={14} /> : <Sun size={14} />}
              </div>

              <div className="w-full flex items-center justify-between px-2 text-slate-500 pointer-events-none">
                <Moon size={14} className={isDark ? "opacity-0" : "opacity-100 text-slate-400"} />
                <Sun size={14} className={!isDark ? "opacity-0" : "opacity-100 text-slate-500"} />
              </div>
            </button>

            <button className={`relative w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              isDark ? "bg-[#12131a] border-slate-800/80 text-slate-400 hover:text-white" : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
            }`}>
              <Bell size={16} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500"></span>
            </button>

            {!isLoggedIn ? (
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setCurrentView("auth");
                }}
                style={{ borderRadius: '50px' }}
                className="relative text-xs font-semibold h-10 p-1 ps-4 pe-11 group transition-all duration-500 hover:ps-10 hover:pe-6 w-fit overflow-hidden cursor-pointer bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 flex items-center justify-between"
              >
                <span className="relative z-10 transition-all duration-500 pr-1">
                  Ro'yxatdan o'tish
                </span>
                <div className="absolute right-1 w-8 h-8 bg-white text-indigo-600 rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45 shadow-md">
                  <ArrowUpRight size={14} />
                </div>
              </button>
            ) : (
              <div className="relative z-50">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountDropdownOpen((prev) => !prev);
                  }}
                  style={{ borderRadius: '50px' }}
                  className={`flex items-center gap-3 px-3 py-1.5 border focus:outline-none cursor-pointer hover:opacity-90 transition-all ${
                    isDark ? "bg-[#12131a] border-slate-700 text-white shadow-sm" : "bg-white border-slate-300 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                    isDark ? "bg-slate-800/80 border-slate-700 text-white" : "bg-slate-200 border-slate-300 text-slate-700"
                  }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className={isDark ? "fill-white" : "fill-slate-700"}>
                      <g clipPath="url(#clip0_3111_32720)">
                        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"/>
                        <path d="M11.9999 14.5C6.98991 14.5 2.90991 17.86 2.90991 22C2.90991 22.28 3.12991 22.5 3.40991 22.5H20.5899C20.8699 22.5 21.0899 22.28 21.0899 22C21.0899 17.86 17.0099 14.5 11.9999 14.5Z"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_3111_32720">
                          <rect width="24" height="24" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div className="hidden sm:block text-left pr-1">
                    <p className={`text-xs font-bold leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>{user.name}</p>
                  </div>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>

                {accountDropdownOpen && (
                  <div className={`absolute right-0 top-12 w-56 border rounded-2xl p-2 shadow-2xl z-50 space-y-1 animate-in fade-in zoom-in-95 duration-150 ${
                    isDark ? "bg-[#12131a] border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
                  }`}>
                    <div className="px-3 py-2 border-b border-slate-800/60 mb-1 space-y-0.5">
                      <p className={`text-xs font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>{user.name}</p>
                      <p className="text-[11px] font-medium text-slate-400 truncate">{user.email || "user@example.com"}</p>
                    </div>

                    <button
                      type="button"
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        isDark ? "hover:bg-slate-800/60 text-slate-200" : "hover:bg-slate-100 text-slate-800"
                      }`}
                    >
                      <span>Profile</span>
                    </button>

                    <button
                      type="button"
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        isDark ? "hover:bg-slate-800/60 text-slate-200" : "hover:bg-slate-100 text-slate-800"
                      }`}
                    >
                      <span>Settings</span>
                    </button>

                    <div className={`my-1 border-t ${isDark ? "border-slate-800/60" : "border-slate-200"}`}></div>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <span>Log out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Dashboard Body with Main Content & Right Sidebar */}
        <div className="flex-1 flex overflow-hidden">

          {/* Main Content View (Scrollable) */}
          <main className="flex-1 overflow-y-auto p-8 space-y-8">
            {activeTab === "Home" ? (
              <>
                {/* Hero Banner */}
                <div className={`relative overflow-visible rounded-3xl border p-8 shadow-2xl transition-colors ${
                  isDark
                    ? "bg-gradient-to-r from-[#12131a] via-[#161722] to-[#12131a] border-slate-800/80"
                    : "bg-gradient-to-r from-white via-slate-50 to-white border-slate-200"
                }`}>
                  <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-semibold">
                        <Layers size={14} />
                        <span>Developer Tools & Resources</span>
                      </div>
                      <h1 className={`text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}>
                        Build Faster With the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Right Tools</span>
                      </h1>
                      <p className={`text-sm leading-relaxed max-w-lg ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}>
                        Find and download the best developer tools, UI kits, templates, CLI utilities and more — all in one place.
                      </p>

                      <div className="pt-3">
                        <div className={`flex items-center px-4 py-2.5 rounded-xl border max-w-sm font-mono text-xs ${
                          isDark ? "bg-[#0a0b10] border-slate-800 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-800"
                        }`}>
                          <div className="flex items-center gap-2">
                            <span className="text-indigo-500 font-bold">$</span>
                            <span>npm install devstore-cli</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hero Graphic / Larger Terminal Window */}
                    <div className="lg:col-span-5 relative flex items-center justify-center p-4">
                      {/* Neon Glow background */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/20 rounded-3xl blur-3xl"></div>

                      <div className="relative w-full flex items-center justify-center">
                        {/* Larger Glassmorphism Terminal Window */}
                        <div className={`w-full max-w-md backdrop-blur-xl border rounded-2xl p-6 shadow-2xl font-mono text-sm space-y-4 ${
                          isDark
                            ? "bg-[#0b0e14]/95 border-white/10 text-slate-200"
                            : "bg-slate-900 text-slate-100 border-slate-800"
                        }`}>
                          <div className="flex items-center justify-between pb-3 border-b border-white/10">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            </div>
                            <span className="text-xs text-slate-400">bash — devstore</span>
                          </div>
                          <div className="space-y-2.5 pt-1">
                            <p className="text-slate-400 font-sans text-xs"># Get started with DevStore</p>
                            <p className="text-sm"><span className="text-cyan-400">$</span> npm install awesome-tool</p>
                            <p className="text-sm"><span className="text-cyan-400">$</span> dev --help</p>
                            <p className="text-emerald-400 pt-2 font-sans text-sm tracking-wide">Better tools. <span className="font-bold">Faster development.</span></p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Popular Categories (Modern Services Card Grid) */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-semibold mb-2">
                        <Layers size={14} />
                        <span>Categories</span>
                      </div>
                      <h2 className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                        Ommabop kategoriyalar
                      </h2>
                      <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        Dasturchilar uchun mo‘ljallangan vositalar va resurslardan iborat maxsus tanlovimiz bilan tanishing.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        icon: Layers,
                        title: "UI Kits",
                        description: "Beautiful components for modern apps and landing pages.",
                      },
                      {
                        icon: Package,
                        title: "Components",
                        description: "Reusable components and widgets for your projects.",
                      },
                      {
                        icon: FileText,
                        title: "Templates",
                        description: "Production-ready full-stack application templates.",
                      },
                      {
                        icon: Terminal,
                        title: "CLI Tools",
                        description: "Powerful command line utilities for workflow automation.",
                      },
                      {
                        icon: Code,
                        title: "Libraries",
                        description: "Essential libraries and packages to speed up development.",
                      },
                      {
                        icon: Globe,
                        title: "Scripts",
                        description: "Automatic scripts, boilerplates and helpers.",
                      },
                    ].map((service) => {
                      const Icon = service.icon;
                      return (
                        <div
                          key={service.title}
                          className={`group relative flex flex-col h-full border rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:shadow-xl ${
                            isDark
                              ? "bg-[#07080c] border-slate-800/80 hover:border-indigo-500/80"
                              : "bg-white border-slate-200 hover:border-indigo-500"
                          }`}
                        >
                          <div className="mb-3 text-indigo-500 transition-transform group-hover:scale-110 w-fit">
                            <Icon size={26} />
                          </div>
                          <h3 className={`mb-1.5 text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                            {service.title}
                          </h3>
                          <p className={`text-xs mb-4 leading-relaxed flex-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                            {service.description}
                          </p>
                          <div className="mt-auto pt-2">
                            <ButtonColorful label="Explore" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Trending Components */}
                <section aria-labelledby="trending-heading" className="space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-semibold mb-2">
                      <TrendingUp size={14} />
                      <span>Top downloads</span>
                    </div>
                    <h2
                      id="trending-heading"
                      className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}
                    >
                      Eng ko'p yuklab olingan dasturlar
                    </h2>
                    <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Eng ko‘p yuklab olinayotgan dasturlar, tillar va kutubxonalar ro'yxati.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        name: "VS Code",
                        type: "Code Editor",
                        users: "8.6k",
                        rating: "4.9",
                        downloads: "12.4k",
                        iconBg: "bg-sky-600",
                        iconText: "VS",
                      },
                      {
                        name: "Docker",
                        type: "Container Platform",
                        users: "7.2k",
                        rating: "4.8",
                        downloads: "9.8k",
                        iconBg: "bg-blue-600",
                        iconText: "D",
                      },
                      {
                        name: "Next.js",
                        type: "React Framework",
                        users: "6.1k",
                        rating: "4.7",
                        downloads: "8.2k",
                        iconBg: "bg-zinc-800 border border-slate-700",
                        iconText: "N",
                      },
                    ].map((item) => (
                      <Card
                        key={item.name}
                        className={`group rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-xl ${
                          isDark
                            ? "border-slate-800/80 bg-[#07080c] text-slate-100 hover:border-indigo-800/80"
                            : "border-slate-200 bg-white text-slate-900 hover:border-indigo-300"
                        }`}
                      >
                        <CardContent className="flex h-full flex-col p-0 space-y-3.5">
                          <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center text-white font-bold text-base shadow-md`}>
                            {item.iconText}
                          </div>

                          <div>
                            <h3 className={`text-base font-bold leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>{item.name}</h3>
                            <p className={`text-xs mt-0.5 ${isDark ? "text-slate-400" : "text-slate-600"}`}>{item.type}</p>
                          </div>

                          <div className="flex items-center gap-1.5 text-xs">
                            <Star size={14} className="fill-amber-400 text-amber-400" />
                            <span className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>{item.rating}</span>
                            <span className="text-slate-400">({item.downloads})</span>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {supportedPlatforms.map(({ name }) => (
                              <span
                                key={name}
                                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium ${
                                  isDark
                                    ? "border-slate-800 bg-[#12131a] text-slate-300"
                                    : "border-slate-200 bg-slate-100 text-slate-700"
                                }`}
                              >
                                {renderPlatformIcon(name, 14, isDark)}
                                <span>{name}</span>
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto pt-3 relative">
                            <DownloadButton
                              downloadStatus={downloadingItems[item.name]?.status || "idle"}
                              progress={downloadingItems[item.name]?.progress || 0}
                              onClick={() => setPlatformDropdown(platformDropdown === item.name ? null : item.name)}
                              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-md shadow-blue-600/30"
                            />

                            {platformDropdown === item.name && (
                              <div className={`absolute bottom-12 left-0 right-0 border rounded-2xl p-2 shadow-2xl z-50 space-y-1 animate-in fade-in zoom-in-95 duration-150 ${
                                isDark ? "bg-[#12131a] border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
                              }`}>
                                <p className="text-[10px] font-bold text-slate-400 px-2 pb-1">OS ni tanlang:</p>
                                {supportedPlatforms.map(({ name }) => (
                                  <button
                                    key={name}
                                    type="button"
                                    onClick={() => handleStartDownload(item.name, name)}
                                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                      isDark ? "hover:bg-slate-800 text-slate-200" : "hover:bg-slate-100 text-slate-800"
                                    }`}
                                  >
                                    {renderPlatformIcon(name, 14, isDark)}
                                    <span>{name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    Ko‘rsatilgan raqamlar hozircha namuna; backend ulanganida haqiqiy statistika bilan almashtiriladi.
                  </p>
                </section>
              </>
            ) : activeTab === "Dasturlash tillari" ? (
              <div className="space-y-6">
                <div>
                  <h2 className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                    Dasturlash tillari
                  </h2>
                  <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    Zamonaviy dasturlash tillari va ularning SDK/CLI muhitlari ro'yxati.
                  </p>
                </div>

                {/* 3 cards in one row matching reference image */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { name: "Python", ext: ".py", version: "3.12.2", desc: "General-purpose high-level programming language.", badge: "Popular", color: "bg-amber-500/15 text-amber-400", downloads: "12.4k", tags: ["Backend", "Data Science", "Skript"] },
                    { name: "JavaScript / Node.js", ext: ".js", version: "v20.11.0", desc: "JavaScript runtime built on Chrome's V8 engine.", badge: "Popular", color: "bg-yellow-500/15 text-yellow-400", downloads: "15.8k", tags: ["Frontend", "Backend", "Modular"] },
                    { name: "TypeScript", ext: ".ts", version: "v5.4.0", desc: "JavaScript with syntax for types.", badge: "Stable", color: "bg-blue-500/15 text-blue-400", downloads: "9.6k", tags: ["Frontend", "Tools", "Modular"] },
                  ].map((lang) => (
                    <div
                      key={lang.name}
                      className={`border rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-xl ${
                        isDark ? "bg-[#07080c] border-slate-800/80 hover:border-indigo-500" : "bg-white border-slate-200 hover:border-indigo-400"
                      }`}
                    >
                      {/* Top Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-2xl ${lang.color} flex items-center justify-center font-bold text-sm shadow-sm`}>
                            {lang.ext}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h3 className={`font-bold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>{lang.name}</h3>
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{lang.badge}</span>
                            </div>
                            <p className="text-[11px] font-mono text-slate-500 mt-0.5">{lang.version}</p>
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          <span>⬇ {lang.downloads}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                        {lang.desc}
                      </p>

                      {/* Category Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {lang.tags.map((tag) => (
                          <span key={tag} className={`px-2.5 py-1 rounded-full text-[10px] font-medium border ${
                            isDark ? "bg-[#12131a] border-slate-800 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-700"
                          }`}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* OS Selector */}
                      <div className="space-y-1.5 pt-1">
                        <p className="text-[11px] font-medium text-slate-400">Kerakli tizimni tanlang:</p>
                        <div className="grid grid-cols-3 gap-1.5">
                          {supportedPlatforms.map(({ name }) => (
                            <button
                              key={name}
                              type="button"
                              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer ${
                                isDark ? "bg-[#12131a] border-slate-800 hover:border-indigo-500 text-slate-200" : "bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800"
                              }`}
                            >
                              {renderPlatformIcon(name, 13, isDark)}
                              <span>{name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Download Button */}
                      <div className="pt-2">
                        <DownloadButton
                          downloadStatus={downloadingItems[lang.name]?.status || "idle"}
                          progress={downloadingItems[lang.name]?.progress || 0}
                          onClick={() => handleStartDownload(lang.name, "Windows")}
                          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-md shadow-blue-600/35 h-10 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center space-y-2">
                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{activeTab}</h3>
                <p className="text-xs text-slate-400">Tez kunda ushbu bo'lim ishga tushiriladi.</p>
              </div>
            )}
          </main>

          {/* Right Sidebar (Non-scrollable) */}
          <aside className={`w-80 border-l p-6 hidden xl:flex flex-col space-y-6 select-none shrink-0 h-full overflow-hidden transition-colors ${
            isDark ? "bg-[#090a0f] border-slate-800/60" : "bg-white border-slate-200"
          }`}>

            {/* Quick Access */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Quick Access</h3>
              <div className="space-y-1">
                {[
                  { name: "My Downloads", icon: Download },
                  { name: "Saved Items", icon: Bookmark },
                  { name: "Recently Viewed", icon: Clock },
                  { name: "Popular Tools", icon: Flame },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={i}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isDark
                          ? "text-slate-400 hover:text-white hover:bg-slate-800/50"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} />
                        <span>{item.name}</span>
                      </div>
                      <ChevronRight size={14} className="text-slate-600" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Supported OS */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Supported OS</h3>
              <div className="space-y-1">
                {supportedPlatforms.map(({ name }) => (
                  <div
                    key={name}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {renderPlatformIcon(name, 15, isDark)}
                      <span>{name}</span>
                    </div>
                    <ChevronRight size={14} className="text-slate-600" />
                  </div>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </div>

    </div>
  );
}
