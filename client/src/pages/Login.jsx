import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { authApi } from "../api/apiClient.js";
import { FEST_EVENTS } from "../data/eventsData.js";

function Login({ onLoginSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    setError("");

    try {
      const data = await authApi.googleLogin(credentialResponse.credential);
      const userObj = data.user || data;

      localStorage.setItem("user", JSON.stringify(userObj));
      if (data.accessToken) {
        localStorage.setItem("accessToken", data.accessToken);
      }

      onLoginSuccess(userObj);
    } catch (err) {
      setError(err.message || "Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121829] text-white relative overflow-hidden flex flex-col justify-between selection:bg-[#FFB400] selection:text-[#121829]">
      {/* Top Marquee Strip */}
      <div className="relative z-20 bg-[#FFB400] text-[#121829] px-4 py-1.5 text-[11px] font-black uppercase tracking-widest flex items-center justify-between">
        <span>★ FEST 2027 OFFICIAL PORTAL</span>
        <span className="hidden sm:inline">★ ENTRY PASSES ₹15 TO ₹100</span>
        <span className="hidden md:inline">★ INSTANT UPI & DIGITAL TICKET WALLET</span>
        <span>★ CAMPUS ARENA</span>
      </div>

      {/* Ambient Spotlights */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#FFB400]/12 blur-3xl" />
        <div className="absolute bottom-0 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#D7263D]/15 blur-3xl" />
      </div>

      {/* Main Split Showcase */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Showcase Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1B2340] border border-white/10 text-xs font-bold text-[#FFB400]">
              <span className="h-2 w-2 rounded-full bg-[#FFB400] animate-ping" />
              <span>Energy • Hype • Impact</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06]">
              Step Into The{" "}
              <span className="bg-gradient-to-r from-[#FFB400] via-[#FF6B2C] to-[#D7263D] bg-clip-text text-transparent">
                Fest 2027 Arena.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Sign in with your college Google account to explore {FEST_EVENTS.length} indoor battles, coding sprints, and flagship tournaments—complete with live seat counts and participant-scaled prize pools.
            </p>

            {/* Mini Event Preview Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              {FEST_EVENTS.slice(0, 3).map((ev) => (
                <div
                  key={ev.id}
                  className="group relative h-28 rounded-2xl overflow-hidden border border-white/15 bg-[#1B2340]"
                >
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover opacity-75 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121829] via-[#121829]/40 to-transparent" />
                  <div className="absolute bottom-2 inset-x-2.5">
                    <p className="text-[10px] font-black text-[#FFB400]">₹{ev.fee}</p>
                    <p className="text-xs font-bold text-white truncate">{ev.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#1B2340] border border-white/15 p-7 sm:p-8 shadow-2xl overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#FFB400] via-[#FF6B2C] to-[#D7263D]" />

              <div className="flex items-center gap-3 mb-6">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#FFB400] via-[#FF6B2C] to-[#D7263D] p-[1.5px]">
                  <div className="h-full w-full rounded-[14.5px] bg-[#121829] flex items-center justify-center font-black text-[#FFB400]">
                    F27
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">Student Check-In</h2>
                  <p className="text-xs text-slate-400">One-click Google authentication</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 text-xs text-slate-300">
                <div className="flex items-center gap-2.5 rounded-xl bg-[#121829] px-3.5 py-2.5 border border-white/5">
                  <span className="text-[#FFB400] font-black">01</span>
                  <span>Read full game rules, round brackets & faculty jury panels</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#121829] px-3.5 py-2.5 border border-white/5">
                  <span className="text-[#FF6B2C] font-black">02</span>
                  <span>Track live seat availability (200–500 seats per arena)</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-[#121829] px-3.5 py-2.5 border border-white/5">
                  <span className="text-emerald-400 font-black">03</span>
                  <span>Pay ₹15–₹100 via UPI and unlock instant digital passes</span>
                </div>
              </div>

              {error && (
                <p className="mb-4 rounded-xl bg-[#D7263D]/15 border border-[#D7263D]/40 px-3.5 py-2.5 text-xs font-medium text-[#D7263D]">
                  {error}
                </p>
              )}

              {/* Google Sign-In Button */}
              <div className="flex flex-col items-center justify-center rounded-2xl bg-[#121829] border border-white/10 p-4">
                {loading ? (
                  <p className="py-2 text-sm font-bold text-[#FFB400]">
                    Signing you into Fest 2027...
                  </p>
                ) : (
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => setError("Google popup closed or failed to authenticate.")}
                    theme="filled_black"
                    shape="pill"
                    size="large"
                    text="continue_with"
                  />
                )}
              </div>

              <p className="mt-4 text-center text-[11px] text-slate-400">
                Your digital passes and payment receipts stay synced to your Google profile.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 border-t border-white/10 py-4 px-6 text-center text-xs text-slate-400">
        Fest 2027 • Campus Technical & Cultural Arena
      </footer>
    </div>
  );
}

export default Login;