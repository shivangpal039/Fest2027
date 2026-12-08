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
      if (data.token) {
        localStorage.setItem("token", data.token);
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
      {/* Subtle Arena Grid & Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 -left-28 h-[30rem] w-[30rem] rounded-full bg-[#FFB400]/12 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[22rem] w-[22rem] rounded-full bg-[#FF6B2C]/8 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#D7263D]/16 blur-3xl" />
      </div>

      {/* Top Festival Marquee Strip */}
      <header className="relative z-20 border-b border-white/10 bg-[#1B2340]/90 backdrop-blur-md">
        <div className="h-1 w-full bg-gradient-to-r from-[#FFB400] via-[#FF6B2C] to-[#D7263D]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-2 text-[#FFB400]">
            <span className="h-2 w-2 rounded-full bg-[#D7263D] animate-pulse" />
            <span>FEST 2027 OFFICIAL PORTAL</span>
          </div>
          <span className="hidden sm:inline text-white/80">
            ENTRY PASSES ₹15 – ₹100
          </span>
          <span className="hidden md:inline text-[#FF6B2C]">
            LIVE SEAT TRACKING • INSTANT QR WALLET
          </span>
          <span className="rounded-md bg-[#D7263D] px-2 py-0.5 text-[10px] text-white">
            SEASON ’27
          </span>
        </div>
      </header>

      {/* Main Split Showcase */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Showcase Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1B2340] border border-[#FFB400]/30 text-xs font-bold tracking-wide text-[#FFB400] shadow-lg shadow-black/20">
              <span className="h-2 w-2 rounded-full bg-[#FFB400] animate-ping" />
              <span>ENERGY • HYPE • IMPACT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-white">
              Step Into The{" "}
              <span className="bg-gradient-to-r from-[#FFB400] via-[#FF6B2C] to-[#D7263D] bg-clip-text text-transparent">
                Fest 2027 Arena.
              </span>
            </h1>

            <p className="text-white/75 text-base sm:text-lg max-w-xl leading-relaxed">
              Sign in with your Google account to unlock{" "}
              <span className="text-white font-semibold">
                {FEST_EVENTS.length} flagship arenas
              </span>
              , coding sprints, and exclusive pro-nights—complete with live seat counts and instant digital passes.
            </p>

            {/* Quick Arena Metrics */}
            <div className="grid grid-cols-3 gap-3 max-w-lg">
              <div className="rounded-2xl bg-[#1B2340]/90 border border-white/10 px-4 py-3">
                <p className="text-xl sm:text-2xl font-black text-[#FFB400]">
                  {FEST_EVENTS.length}+
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                  Live Arenas
                </p>
              </div>
              <div className="rounded-2xl bg-[#1B2340]/90 border border-white/10 px-4 py-3">
                <p className="text-xl sm:text-2xl font-black text-[#FF6B2C]">
                  ₹15–100
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                  Pass Tiers
                </p>
              </div>
              <div className="rounded-2xl bg-[#1B2340]/90 border border-white/10 px-4 py-3">
                <p className="text-xl sm:text-2xl font-black text-[#D7263D]">
                  24/7
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                  Pass Wallet
                </p>
              </div>
            </div>

            {/* Featured Events Strip */}
            <div className="pt-1 max-w-lg">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-black uppercase tracking-widest text-white/60">
                  Featured Lineup
                </span>
                <span className="text-[11px] font-bold text-[#FFB400]">
                  Limited Arena Slots →
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {FEST_EVENTS.slice(0, 3).map((ev) => (
                  <div
                    key={ev.id}
                    className="group relative h-32 rounded-2xl overflow-hidden border border-white/15 bg-[#1B2340] hover:border-[#FFB400]/70 transition-all duration-300 shadow-lg shadow-black/30"
                  >
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="h-full w-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121829] via-[#121829]/45 to-transparent" />
                    <span className="absolute top-2 right-2 rounded-md bg-[#121829]/90 border border-[#FFB400]/40 px-2 py-0.5 text-[10px] font-black text-[#FFB400]">
                      ₹{ev.fee}
                    </span>
                    <div className="absolute bottom-2.5 inset-x-2.5">
                      <p className="text-xs font-extrabold text-white truncate">
                        {ev.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Digital Pass Check-In Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#1B2340] border border-white/15 shadow-2xl shadow-black/50 overflow-hidden">
              {/* Top Gradient Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#FFB400] via-[#FF6B2C] to-[#D7263D]" />

              <div className="p-7 sm:p-8 pb-6">
                {/* Pass Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#FFB400] via-[#FF6B2C] to-[#D7263D] p-[1.5px] shadow-lg shadow-[#D7263D]/20">
                      <div className="h-full w-full rounded-[14.5px] bg-[#121829] flex items-center justify-center">
                        <svg
                          className="h-6 w-6 text-[#FFB400]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h2 className="text-xl font-black tracking-tight text-white">
                        Student Check-In
                      </h2>
                      <p className="text-xs text-white/65">
                        One-click Google arena verification
                      </p>
                    </div>
                  </div>

                  <span className="rounded-lg bg-[#121829] border border-[#FFB400]/30 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#FFB400]">
                    VIP ACCESS
                  </span>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5 text-xs text-white/85">
                  <div className="flex items-center gap-3 rounded-xl bg-[#121829]/90 px-3.5 py-3 border border-white/10">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFB400]/15 text-[11px] font-black text-[#FFB400]">
                      01
                    </span>
                    <span>
                      Inspect rulebooks, round brackets &amp; jury schedules
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-[#121829]/90 px-3.5 py-3 border border-white/10">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FF6B2C]/15 text-[11px] font-black text-[#FF6B2C]">
                      02
                    </span>
                    <span>
                      Monitor real-time seat availability across every event
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-[#121829]/90 px-3.5 py-3 border border-white/10">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#D7263D]/20 text-[11px] font-black text-[#D7263D]">
                      03
                    </span>
                    <span>
                      Checkout via Razorpay UPI &amp; store passes in your wallet
                    </span>
                  </div>
                </div>
              </div>

              {/* Perforated Ticket Divider */}
              <div className="relative flex items-center justify-between my-1">
                <div className="h-5 w-5 -ml-2.5 rounded-full bg-[#121829] border-r border-white/15" />
                <div className="w-full border-t border-dashed border-white/20 mx-2" />
                <div className="h-5 w-5 -mr-2.5 rounded-full bg-[#121829] border-l border-white/15" />
              </div>

              {/* Auth Action Section */}
              <div className="p-7 sm:p-8 pt-5">
                {error && (
                  <div className="mb-4 rounded-xl bg-[#D7263D]/15 border border-[#D7263D]/50 px-3.5 py-2.5 text-xs font-semibold text-[#FF6B2C]">
                    {error}
                  </div>
                )}

                <div className="rounded-2xl bg-gradient-to-r from-[#FFB400]/40 via-[#FF6B2C]/40 to-[#D7263D]/40 p-[1px]">
                  <div className="flex flex-col items-center justify-center rounded-[15px] bg-[#121829] p-4">
                    {loading ? (
                      <div className="flex items-center gap-2.5 py-2">
                        <span className="h-4 w-4 rounded-full border-2 border-[#FFB400] border-t-transparent animate-spin" />
                        <p className="text-sm font-bold text-[#FFB400]">
                          Verifying Arena Pass...
                        </p>
                      </div>
                    ) : (
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() =>
                          setError("Google popup closed or failed to authenticate.")
                        }
                        theme="filled_black"
                        shape="pill"
                        size="large"
                        text="continue_with"
                      />
                    )}
                  </div>
                </div>

                <p className="mt-4 text-center text-[11px] text-white/55">
                  Digital passes and Razorpay receipts sync automatically to your Google profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#121829]/80 backdrop-blur-sm py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <span>© 2027 Fest Arena • All Rights Reserved</span>
          <span className="text-[#FFB400]/80 font-semibold">
            Powered by Razorpay &amp; Google Identity
          </span>
        </div>
      </footer>
    </div>
  );
}

export default Login;