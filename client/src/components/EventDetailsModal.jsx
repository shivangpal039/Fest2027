import { useEffect, useState } from "react";
import { calculatePrizeDetails } from "../data/eventsData.js";

const TABS = [
  { id: "guide", label: "How to play" },
  { id: "rounds", label: "Rounds" },
  { id: "prize", label: "Prize pool" },
  { id: "jury", label: "Jury" },
];

function EventDetailsModal({ event, liveCount = 0, isSelected, isRegistered, onClose, onToggleSelect }) {
  const [section, setSection] = useState("guide");


  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  if (!event) return null;

  const liveBooked = Math.min(event.maxSeats, liveCount);
  const prize = calculatePrizeDetails(event.fee, liveBooked, event.maxSeats, event.payoutRatio);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog" aria-modal="true" aria-label={event.title}
        className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden border-2 border-black bg-[#101A4D] shadow-[8px_8px_0_#D6F23A] sm:max-h-[90vh]"
      >
        
        <div className="relative h-40 shrink-0 border-b-2 border-black bg-[#0A0F2C] sm:h-48">
          <img src={event.image} alt="" className="h-full w-full object-cover grayscale-[30%]" />
          <div className="halftone absolute inset-0 opacity-40 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101A4D] via-transparent to-transparent" />
          <button onClick={onClose} aria-label="Close"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border-2 border-black bg-white font-bold text-[#0A0F2C] transition hover:bg-[#E8263D] hover:text-white cursor-pointer">✕</button>
          <div className="absolute inset-x-5 bottom-3 flex items-end justify-between gap-3">
            <div>
              <span className="border-2 border-black bg-[#FFC400] px-2.5 py-0.5 text-[11px] font-bold text-[#0A0F2C]">{event.category} · {event.teamSize}</span>
              <h2 className="font-display mt-1.5 text-2xl leading-tight sm:text-3xl">{event.title}</h2>
            </div>
            <span className="font-display rotate-3 border-2 border-black bg-[#D6F23A] px-3 py-1.5 text-lg text-[#0A0F2C] hard">₹{event.fee}</span>
          </div>
        </div>

        
        <div className="grid shrink-0 grid-cols-1 gap-2 border-b-2 border-black bg-[#0A0F2C] px-5 py-3 text-xs sm:grid-cols-3">
          <div><span className="block text-slate-400">Venue</span><span className="font-bold">{event.venue}</span></div>
          <div><span className="block text-slate-400">Schedule</span><span className="font-bold">{event.timing}</span></div>
          <div className="sm:text-right"><span className="block text-slate-400">Seats taken</span><span className="font-bold text-[#D6F23A]">{liveBooked} / {event.maxSeats}</span></div>
        </div>

        
        <div className="flex shrink-0 gap-2 overflow-x-auto border-b-2 border-black px-5 py-3" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={section === t.id} onClick={() => setSection(t.id)}
              className={`shrink-0 border-2 border-black px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                section === t.id ? "bg-[#D6F23A] text-[#0A0F2C] hard" : "bg-[#0A0F2C] text-slate-300 hover:text-white"}`}>
              {t.label}
            </button>
          ))}
        </div>

    
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 text-sm">
          {section === "guide" && (
            <>
              <div>
                <h3 className="font-display mb-2.5 text-sm text-[#D6F23A]">How to play</h3>
                <ol className="space-y-2">
                  {event.howToPlay.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 border border-white/15 bg-[#0A0F2C] p-3">
                      <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center bg-[#FF2E9A] text-xs">{i + 1}</span>
                      <span className="leading-relaxed text-slate-200">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="font-display mb-2.5 text-sm text-[#FF2E9A]">Fair-play rules</h3>
                <ul className="space-y-2">
                  {event.rules.map((r, i) => (
                    <li key={i} className="flex gap-2.5 border-l-4 border-[#FF2E9A] bg-[#0A0F2C]/60 px-3.5 py-2.5 text-slate-300">{r}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {section === "rounds" && (
            <>
              <div className="border-2 border-dashed border-[#FFC400]/60 bg-[#0A0F2C] p-4">
                <p className="font-display mb-1 text-xs text-[#FFC400]">Group formation & seeding</p>
                <p className="leading-relaxed text-slate-200">{event.groupsAndRounds.groupFormation}</p>
              </div>
              {event.groupsAndRounds.rounds.map((r, i) => (
                <div key={i} className="border border-white/15 bg-[#0A0F2C] p-4">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <h4 className="font-bold">{r.name}</h4>
                    <span className="bg-[#2447FF] px-2.5 py-0.5 text-[11px] font-bold">Stage {i + 1}</span>
                  </div>
                  <p className="mb-2 text-xs text-slate-400">{r.format}</p>
                  <p className="text-xs font-bold text-[#D6F23A]">Moves on: {r.advancement}</p>
                </div>
              ))}
            </>
          )}

          {section === "prize" && (
            <div className="space-y-4">
              <div className="border border-white/15 bg-[#0A0F2C] p-4">
                <p className="text-xs leading-relaxed text-slate-300">
                  <b className="text-white">{Math.round(event.payoutRatio * 100)}% of all entry fees</b> go to winners ({liveBooked} players × ₹{event.fee}). More signups, bigger prizes.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="border-2 border-black bg-[#FFC400] p-3 text-[#0A0F2C] hard">
                    <p className="text-[11px] font-bold">Pool right now</p>
                    <p className="font-display text-xl sm:text-2xl">₹{prize.currentPool.toLocaleString()}</p>
                  </div>
                  <div className="border-2 border-black bg-[#D6F23A] p-3 text-[#0A0F2C] hard">
                    <p className="text-[11px] font-bold">At {event.maxSeats} seats</p>
                    <p className="font-display text-xl sm:text-2xl">₹{prize.maxPool.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[["1st · 50%", prize.firstPlace, "#FFC400", `Max ₹${prize.maxFirstPlace.toLocaleString()}`], ["2nd · 30%", prize.secondPlace, "#ffffff"], ["3rd · 20%", prize.thirdPlace, "#FF2E9A"]].map(([l, v, c, sub]) => (
                  <div key={l} className="border-2 bg-[#0A0F2C] p-3" style={{ borderColor: c }}>
                    <p className="text-xs font-bold" style={{ color: c }}>{l}</p>
                    <p className="font-display mt-1 text-base sm:text-lg">₹{v.toLocaleString()}</p>
                    {sub && <p className="mt-0.5 text-[10px] text-slate-400">{sub}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === "jury" && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-[#FFC400]/60 bg-[#0A0F2C] p-4">
                <p className="font-display text-xs text-[#FFC400]">College authority & patron</p>
                <p className="mt-1 font-bold">{event.jury.authority}</p>
              </div>
              {[["Faculty jury", event.jury.professors, "#FF2E9A"], ["Student event team", event.jury.management, "#D6F23A"]].map(([t, list, c]) => (
                <div key={t} className="border border-white/15 bg-[#0A0F2C] p-4">
                  <p className="font-display mb-2 text-xs" style={{ color: c }}>{t}</p>
                  <ul className="space-y-1.5 text-slate-200">{list.map((p, i) => <li key={i}>• {p}</li>)}</ul>
                </div>
              ))}
            </div>
          )}
        </div>

        
        <div className="flex shrink-0 items-center justify-between gap-3 border-t-2 border-black bg-[#0A0F2C] px-5 py-3.5">
          <button onClick={onClose} className="border-2 border-white/40 px-4 py-2.5 text-xs font-bold transition hover:bg-white hover:text-[#0A0F2C] cursor-pointer">Close</button>
          {isRegistered ? (
            <span className="border-2 border-[#D6F23A] px-5 py-2.5 text-xs font-bold text-[#D6F23A]">✓ Already in your passes</span>
          ) : (
            <button onClick={() => { onToggleSelect(event.id); onClose(); }}
              className={`${isSelected ? "btn-lime" : "btn-pink"} px-6 py-2.5 text-xs font-bold cursor-pointer`}>
              {isSelected ? "Remove from cart" : `Add to cart · ₹${event.fee}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export default EventDetailsModal;