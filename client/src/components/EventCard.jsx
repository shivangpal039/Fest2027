import { useState } from "react";
import { calculatePrizeDetails } from "../data/eventsData.js";

function EventCard({ event, liveCount = 0, isSelected, isRegistered, onToggleSelect, onReadDetails }) {
  const [imageBroken, setImageBroken] = useState(false);

  const liveBooked = Math.min(event.maxSeats, liveCount);
  const seatsLeft = Math.max(0, event.maxSeats - liveBooked);
  const isSoldOut = seatsLeft === 0 && !isRegistered;
  const fillPercent = Math.round((liveBooked / event.maxSeats) * 100);
  const prize = calculatePrizeDetails(event.fee, liveBooked, event.maxSeats, event.payoutRatio);

  return (
    <article
      className={`group flex flex-col justify-between border-2 border-black bg-[#101A4D] transition-all duration-200 ${
        isSelected
          ? "-translate-y-1 shadow-[6px_6px_0_#D6F23A] ring-2 ring-[#D6F23A]"
          : "shadow-[5px_5px_0_#000] hover:-translate-y-1 hover:shadow-[8px_8px_0_#FF2E9A]"
      } ${isRegistered ? "opacity-80" : ""}`}
    >
      <div>
        <div onClick={() => onReadDetails(event)} className="relative h-44 w-full cursor-pointer overflow-hidden border-b-2 border-black bg-[#0A0F2C]">
          {!imageBroken ? (
            <img src={event.image} alt={event.title} loading="lazy" onError={() => setImageBroken(true)}
              className="h-full w-full object-cover grayscale-[40%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
          ) : (
            <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${event.fallbackGradient}`}>
              <span className="font-display text-2xl text-white/30">{event.category}</span>
            </div>
          )}
          <div className="halftone absolute inset-0 opacity-40 mix-blend-overlay" />
          <span className="absolute left-3 top-3 border-2 border-black bg-[#FFC400] px-2.5 py-0.5 text-[11px] font-bold text-[#0A0F2C]">{event.category}</span>
          <span className="font-display absolute right-3 top-3 rotate-3 border-2 border-black bg-[#D6F23A] px-3 py-1 text-base text-[#0A0F2C] hard">₹{event.fee}</span>
          <div className="absolute inset-x-3 bottom-2 flex justify-between text-[11px] font-bold">
            <span className="bg-black/70 px-2 py-0.5">{event.teamSize}</span>
            <span className="bg-black/70 px-2 py-0.5 text-[#D6F23A]">Tap for rules</span>
          </div>
        </div>

        <div className="px-5 pb-4 pt-4">
          <h2 onClick={() => onReadDetails(event)} className="font-display cursor-pointer text-xl leading-tight transition-colors hover:text-[#D6F23A]">
            {event.title}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-300">{event.tagline}</p>

          <div className="mt-4 border-2 border-dashed border-white/25 bg-[#0A0F2C] p-3">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] text-slate-400">Prize pool now ({liveBooked} joined)</p>
                <p className="font-display text-xl text-[#FFC400]">₹{prize.currentPool.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-slate-400">If all {event.maxSeats} seats fill</p>
                <p className="text-sm font-bold text-[#D6F23A]">₹{prize.maxPool.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-between text-[11px]">
              <span className="text-slate-300">{liveBooked} / {event.maxSeats} seats</span>
              <span className={`font-bold ${seatsLeft < 30 ? "text-[#FF2E9A]" : "text-slate-400"}`}>
                {isSoldOut ? "Sold out" : `${seatsLeft} left`}
              </span>
            </div>
            <div className="mt-1 h-2.5 w-full border border-black bg-white/10">
              <div style={{ width: `${fillPercent}%` }} className="h-full bg-gradient-to-r from-[#D6F23A] via-[#FFC400] to-[#FF2E9A] transition-[width] duration-700" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="mb-4 space-y-1 border-t-2 border-black/60 pt-3 text-xs text-slate-300">
          <p className="truncate"><span className="mr-1.5 text-[#FF2E9A]">●</span>{event.venue}</p>
          <p><span className="mr-1.5 text-[#FFC400]">●</span>{event.timing}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => onReadDetails(event)}
            className="border-2 border-white/40 px-3 py-2.5 text-xs font-bold transition hover:bg-white hover:text-[#0A0F2C] cursor-pointer">
            Rules & jury
          </button>
          {isRegistered ? (
            <div className="border-2 border-[#D6F23A] bg-[#D6F23A]/10 px-3 py-2.5 text-center text-xs font-bold text-[#D6F23A]">✓ You're in</div>
          ) : isSoldOut ? (
            <div className="border-2 border-[#FF2E9A] px-3 py-2.5 text-center text-xs font-bold text-[#FF2E9A]">Sold out</div>
          ) : (
            <button type="button" onClick={() => onToggleSelect(event.id)} aria-pressed={isSelected}
              className={`${isSelected ? "btn-lime" : "btn-pink"} px-3 py-2.5 text-xs font-bold cursor-pointer`}>
              {isSelected ? "Selected ✓" : `Add ₹${event.fee}`}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
export default EventCard;