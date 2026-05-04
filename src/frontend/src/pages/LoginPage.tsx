import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Navigate } from "@tanstack/react-router";
import { GraduationCap, LogIn } from "lucide-react";

export default function LoginPage() {
  const { login, isAuthenticated, isInitializing, loginStatus } =
    useInternetIdentity();

  const isLoggingIn = loginStatus === "logging-in";

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="flex h-full min-h-[60vh] items-center justify-center pb-20 lg:pb-6">
      <div
        className="glass-card p-8 text-center w-full max-w-sm animate-fade-in-up"
        data-ocid="login.panel"
      >
        <GraduationCap size={48} className="text-white/80 mx-auto mb-4" />
        <h1
          className="text-white font-bold text-xl mb-1"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          ইয়াকুব আলী মডেল একাডেমি
        </h1>
        <p
          className="text-white/60 text-sm mb-6"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          স্থাপিতঃ ২০০৯ ইং
        </p>
        <p
          className="text-white/50 text-xs mb-6"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          আপনার একাউন্টে প্রবেশ করতে Internet Identity ব্যবহার করুন
        </p>
        <Button
          data-ocid="login.submit_button"
          className="w-full bg-white text-primary font-semibold hover:bg-white/90 transition-smooth"
          onClick={login}
          disabled={isInitializing || isLoggingIn}
        >
          {isInitializing ? (
            <span className="animate-pulse">লোড হচ্ছে...</span>
          ) : isLoggingIn ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
              লগইন হচ্ছে...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <LogIn size={16} /> Internet Identity দিয়ে লগইন
            </span>
          )}
        </Button>

        <p
          className="text-white/30 text-xs mt-4"
          style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
        >
          পড় তোমার প্রভুর নামে
        </p>
      </div>
    </div>
  );
}
