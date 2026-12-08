import { useState } from "react";

function NightShowDetailsModal({
  show,
  liveCount = 0,
  isRegistered,
  isClaiming,
  onClose,
  onClaimFree,
}) {
  const [activeTab, setActiveTab] = useState("lineup"); 

  if (!show) return null;

  const liveBooked = Math.min(show.maxSeats, liveCount);
  const isSoldOut = liveBooked >= show.maxSeats && !isRegistered;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F2C]/85 backdrop-blur-md p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl border-2 border-black bg-[#101A4D] text-white hard overflow-hidden my-auto"
      >
        
        <div className="relative h-52 w-full border-b-2 border-black bg-[#0A0F2C]">
          <img
            src={show.image}
            alt={show.uniqueTitle}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101A4D] via-[#101A4D]/55 to-black/30" />

          <button
            onClick={onClose}
            aria-label="Close show details"
            className="absolute top-4 right-4 border-2 border-black bg-white px-3 py-1 text-xs font-black text-[#0A0F2C] transition hover:bg-[#E8263D] hover:text-white cursor-pointer"
          >
            ✕
          </button>

          <div className="absolute bottom-4 inset-x-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-display inline-block border-2 border-black bg-[#FF2E9A] px-2.5 py-0.5 text-[11px] uppercase text-white mb-2">
                {show.nightBadge}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                {show.uniqueTitle}
              </h2>
            </div>

            <div className="border-2 border-black bg-[#D6F23A] px-3.5 py-1.5 text-right text-[#0A0F2C] hard">
              <p className="text-[10px] font-black uppercase">Student Entry</p>
              <p className="font-display text-xl">FREE</p>
            </div>
          </div>
        </div>

        
        <div className="grid grid-cols-3 gap-2 border-b-2 border-black bg-[#0A0F2C] px-6 py-3 text-xs">
          <div>
            <span className="text-slate-400 block">Venue</span>
            <span className="font-bold text-white">{show.venue}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Timing</span>
            <span className="font-bold text-white">{show.timing}</span>
          </div>
          <div className="text-right">
            <span className="text-slate-400 block">Passes Claimed</span>
            <span className="font-bold text-[#D6F23A]">
              {liveBooked} / {show.maxSeats}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b-2 border-black px-6 py-3 bg-[#101A4D]">
          {[
            { id: "lineup", label: "All Performances & Song Names" },
            { id: "cast", label: "Performers, Singers & Roles" },
            { id: "rules", label: "Entry Rules & Organizers" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-display px-3.5 py-1.5 text-xs uppercase border-2 border-black transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#D6F23A] text-[#0A0F2C] hard"
                  : "bg-[#0A0F2C] text-white hover:bg-[#2447FF]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        
        <div className="p-6 max-h-[54vh] overflow-y-auto space-y-4 text-sm">
          {activeTab === "lineup" &&
            show.performances.map((act, idx) => (
              <div
                key={idx}
                className="border-2 border-black bg-[#0A0F2C] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#FFC400]">
                      {act.slot} • {act.actType}
                    </span>
                    <h3 className="font-display text-lg uppercase text-white mt-0.5">
                      {act.actTitle}
                    </h3>
                  </div>
                  <span className="border border-black bg-[#FF2E9A] px-2.5 py-0.5 text-[11px] font-black uppercase text-white">
                    Act #{idx + 1}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-[#D6F23A] mb-1.5">
                    Songs & Musical Score:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {act.songs.map((song, sIdx) => (
                      <span
                        key={sIdx}
                        className="border border-white/15 bg-[#101A4D] px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        ♪ {song}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-[#FFC400] mb-1.5">
                    Performed By & Roles:
                  </p>
                  <ul className="space-y-1 text-xs text-slate-200">
                    {act.castAndRoles.map((member, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2">
                        <span className="text-[#D6F23A] font-black">▸</span>
                        <span>
                          <strong className="text-white">{member.name}</strong> —{" "}
                          {member.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

          {activeTab === "cast" && (
            <div className="space-y-3">
              {show.performances.map((act, idx) => (
                <div
                  key={idx}
                  className="border-2 border-black bg-[#0A0F2C] p-4"
                >
                  <p className="font-display text-sm uppercase text-[#D6F23A] mb-2">
                    {act.actTitle} ({act.actType})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {act.castAndRoles.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="border border-white/15 bg-[#101A4D] p-3"
                      >
                        <p className="font-bold text-white text-sm">{member.name}</p>
                        <p className="text-xs text-[#FFC400] mt-0.5">{member.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "rules" && (
            <div className="space-y-4">
              <div className="border-2 border-black bg-[#0A0F2C] p-4">
                <p className="font-display text-xs uppercase text-[#D6F23A] mb-2">
                  Amphitheatre & Concert Entry Guidelines
                </p>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {show.rulesAndManagement.entryGuidelines.map((rule, idx) => (
                    <li key={idx}>• {rule}</li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-black bg-[#0A0F2C] p-4">
                <p className="font-display text-xs uppercase text-[#FF2E9A] mb-2">
                  College Authority & Show Management
                </p>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {show.rulesAndManagement.authorityAndJury.map((person, idx) => (
                    <li key={idx}>• {person}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        
        <div className="flex items-center justify-between gap-3 border-t-2 border-black bg-[#0A0F2C] px-6 py-4">
          <button
            onClick={onClose}
            className="font-display border-2 border-black bg-white px-4 py-2.5 text-xs uppercase text-[#0A0F2C] hover:bg-[#FFC400] cursor-pointer"
          >
            Close Lineup
          </button>

          {isRegistered ? (
            <span className="font-display border-2 border-black bg-[#D6F23A] px-5 py-2.5 text-xs uppercase text-[#0A0F2C]">
              ✓ Free Pass Claimed
            </span>
          ) : isSoldOut ? (
            <span className="font-display border-2 border-black bg-[#E8263D] px-5 py-2.5 text-xs uppercase text-white">
              Passes Full
            </span>
          ) : (
            <button
              disabled={isClaiming}
              onClick={() => {
                onClaimFree(show);
                onClose();
              }}
              className="font-display border-2 border-black bg-[#FF2E9A] px-6 py-2.5 text-xs uppercase text-white transition hover:bg-[#2447FF] disabled:opacity-50 hard cursor-pointer"
            >
              {isClaiming ? "Claiming..." : "Claim Free Night Pass"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default NightShowDetailsModal;