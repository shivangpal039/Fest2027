import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { authApi } from "../api/apiClient.js";
import { FEST_EVENTS } from "../data/eventsData.js";
import { EXCLUSIVE_NIGHT_SHOWS } from "../data/nightShowsData.js";
import CustomCursor from "../components/CustomCursor.jsx";

function Login({ onLoginSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalEventsCount = FEST_EVENTS.length + EXCLUSIVE_NIGHT_SHOWS.length;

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
    <div className="grain relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#0A0F2C] text-white selection:bg-[#D6F23A] selection:text-[#0A0F2C]">
      <CustomCursor />

      {/* Background: Halftone + Soft Colour Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="halftone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]" />
        <div className="absolute -left-24 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#2447FF]/25 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#FF2E9A]/15 blur-3xl" />
      </div>

      {/* Top Brutalist Header Bar */}
      <header className="relative z-30 border-b-2 border-black bg-[#0A0F2C]/95 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-10">
          <div className="flex items-center gap-2.5">
            <span className="font-display -rotate-3 border-2 border-black bg-[#FF2E9A] px-2 py-1 text-sm text-white hard">
              F27
            </span>
            <span className="font-display text-lg leading-none text-white sm:text-xl">
              FEST <span className="text-[#D6F23A]">2027</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden border-2 border-black bg-[#101A4D] px-3 py-1 text-xs font-bold text-slate-200 sm:inline-block">
              2 FREE PRO-NIGHTS + {FEST_EVENTS.length} ARENAS
            </span>
            <span className="font-display border-2 border-black bg-[#FFC400] px-3 py-1 text-xs uppercase text-[#0A0F2C] hard">
              ENTRY ₹15–₹100
            </span>
          </div>
        </div>
      </header>

      {/* Main Split Poster Layout */}
      <main className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-10 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Poster Column */}
          <div className="space-y-6 lg:col-span-7">
            <span className="font-display inline-block -rotate-1 border-2 border-black bg-[#FF2E9A] px-3 py-1 text-xs uppercase text-white hard">
              Official Student Portal • Live Seat Counter
            </span>

            <h1 className="font-display text-4xl uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Step Into The{" "}
              <span className="text-[#D6F23A]">Fest 2027</span>{" "}
              <span className="inline-block border-2 border-black bg-[#2447FF] px-3 py-0.5 text-white shadow-[5px_5px_0_#000]">
                Arena.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Sign in with your Google account to claim your{" "}
              <strong className="text-[#D6F23A]">free passes</strong> for Night 1 &amp; Night 2 shows, track real-time arena seat counts, and enter cash-pool competitions starting at ₹15.
            </p>

            {/* Brutalist Metric Blocks */}
            <div className="grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              <div className="border-2 border-black bg-[#101A4D] p-3.5 shadow-[4px_4px_0_#000]">
                <p className="font-display text-2xl text-[#D6F23A] sm:text-3xl">
                  {totalEventsCount}
                </p>
                <p className="mt-0.5 text-[11px] font-bold uppercase text-slate-300">
                  Total Events
                </p>
              </div>
              <div className="border-2 border-black bg-[#101A4D] p-3.5 shadow-[4px_4px_0_#000]">
                <p className="font-display text-2xl text-[#FFC400] sm:text-3xl">
                  ₹15–100
                </p>
                <p className="mt-0.5 text-[11px] font-bold uppercase text-slate-300">
                  Arena Entry
                </p>
              </div>
              <div className="border-2 border-black bg-[#101A4D] p-3.5 shadow-[4px_4px_0_#000]">
                <p className="font-display text-2xl text-[#FF2E9A] sm:text-3xl">
                  FREE
                </p>
                <p className="mt-0.5 text-[11px] font-bold uppercase text-slate-300">
                  2 Night Shows
                </p>
              </div>
            </div>

            {/* Featured Lineup Cards (matching EventCard.jsx style) */}
            <div className="max-w-xl pt-1">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-display text-xs uppercase text-slate-300">
                  Featured Arenas
                </span>
                <span className="text-xs font-bold text-[#D6F23A]">
                  Live Prize Pools →
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {FEST_EVENTS.slice(0, 3).map((ev) => (
                  <div
                    key={ev.id}
                    className="group relative border-2 border-black bg-[#101A4D] shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#FF2E9A]"
                  >
                    <div className="relative h-24 w-full overflow-hidden border-b-2 border-black bg-[#0A0F2C]">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="h-full w-full object-cover grayscale-[40%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <div className="halftone absolute inset-0 opacity-40 mix-blend-overlay" />
                      <span className="font-display absolute right-1.5 top-1.5 rotate-3 border-2 border-black bg-[#D6F23A] px-2 py-0.5 text-xs text-[#0A0F2C]">
                        ₹{ev.fee}
                      </span>
                    </div>
                    <div className="p-2">
                      <p className="truncate text-[10px] font-bold uppercase text-[#FFC400]">
                        {ev.category}
                      </p>
                      <p className="font-display truncate text-xs text-white">
                        {ev.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Check-In Ticket Card (matching PassesWallet.jsx style) */}
          <div className="lg:col-span-5">
            <div className="relative border-2 border-black bg-[#F6F3E8] text-[#0A0F2C] shadow-[8px_8px_0_#D6F23A]">
              {/* Acid Lime Ticket Header */}
              <div className="flex items-center justify-between border-b-2 border-black bg-[#D6F23A] px-5 py-3">
                <span className="font-display text-xs uppercase">
                  FEST 2027 · STUDENT CHECK-IN
                </span>
                <span className="border-2 border-black bg-[#0A0F2C] px-2.5 py-0.5 text-[11px] font-bold text-[#D6F23A]">
                  GATE PASS
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-600">
                      Authentication
                    </p>
                    <h2 className="font-display text-2xl uppercase leading-tight sm:text-3xl">
                      Claim Your Pass
                    </h2>
                  </div>
                  <span className="font-display -rotate-2 border-2 border-black bg-[#FF2E9A] px-2.5 py-1 text-xs uppercase text-white hard">
                    INSTANT
                  </span>
                </div>

                {/* Brutalist Checklist Rows */}
                <div className="mt-5 space-y-2.5 text-xs">
                  <div className="flex items-center gap-3 border-2 border-black bg-white p-2.5">
                    <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center border-2 border-black bg-[#FFC400] text-[#0A0F2C]">
                      01
                    </span>
                    <span className="font-bold">
                      Claim FREE tickets for Night 1 &amp; Night 2 shows
                    </span>
                  </div>
                  <div className="flex items-center gap-3 border-2 border-black bg-white p-2.5">
                    <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center border-2 border-black bg-[#D6F23A] text-[#0A0F2C]">
                      02
                    </span>
                    <span className="font-bold">
                      Read full game rules, brackets &amp; jury details
                    </span>
                  </div>
                  <div className="flex items-center gap-3 border-2 border-black bg-white p-2.5">
                    <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center border-2 border-black bg-[#FF2E9A] text-white">
                      03
                    </span>
                    <span className="font-bold">
                      Book ₹15–₹100 events &amp; store receipts in My Passes
                    </span>
                  </div>
                </div>

                {/* Perforated Ticket Cutout Divider */}
                <div className="relative -mx-6 my-6 border-t-2 border-dashed border-black/50 sm:-mx-7">
                  <span className="absolute -left-3.5 -top-3 h-6 w-6 rounded-full border-2 border-black bg-[#0A0F2C]" />
                  <span className="absolute -right-3.5 -top-3 h-6 w-6 rounded-full border-2 border-black bg-[#0A0F2C]" />
                </div>

                {error && (
                  <div className="mb-4 border-2 border-black bg-[#E8263D] px-3.5 py-2.5 text-xs font-bold text-white shadow-[3px_3px_0_#000]">
                    {error}
                  </div>
                )}

                {/* Google Sign-In Dock */}
                <div className="flex flex-col items-center justify-center border-2 border-black bg-[#0A0F2C] p-4 shadow-[4px_4px_0_#000]">
                  {loading ? (
                    <p className="font-display py-2 text-xs uppercase text-[#D6F23A]">
                      Issuing your Fest 2027 pass...
                    </p>
                  ) : (
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={() =>
                        setError("Google popup closed or failed to authenticate.")
                      }
                      theme="filled_black"
                      shape="rectangular"
                      size="large"
                      text="continue_with"
                    />
                  )}
                </div>

                <p className="mt-4 text-center text-[11px] font-bold text-slate-600">
                  Show your receipt ID at the venue desk after booking.
                </p>
              </div>

              {/* Matching Checkered Ticket Bottom Strip */}
              <div className="checker" />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Brutalist Footer */}
      <footer className="relative z-10 border-t-2 border-black bg-[#101A4D] px-5 py-4 sm:px-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 text-xs text-slate-300 sm:flex-row">
          <span className="font-display uppercase text-white">
            FEST <span className="text-[#D6F23A]">2027</span> · CAMPUS ARENA
          </span>
          <span className="font-bold">
            Live Seat Tracking • Instant Digital Passes
          </span>
        </div>
      </footer>
    </div>
  );
}

export default Login;