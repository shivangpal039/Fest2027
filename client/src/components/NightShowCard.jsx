function NightShowCard({
  show,
  liveCount = 0,
  isRegistered,
  isClaiming,
  onClaimFree,
  onReadDetails,
}) {
  const liveBooked = Math.min(show.maxSeats, liveCount);
  const seatsLeft = Math.max(0, show.maxSeats - liveBooked);
  const isSoldOut = seatsLeft === 0 && !isRegistered;
  const fillPercent = Math.round((liveBooked / show.maxSeats) * 100);

  return (
    <div
      className={`group flex flex-col justify-between border-2 border-black bg-[#101A4D] transition ${
        isRegistered ? "ring-2 ring-[#D6F23A]" : "hard hover:-translate-y-1"
      }`}
    >
      <div>
        
        <div
          onClick={() => onReadDetails(show)}
          className="relative h-56 w-full overflow-hidden border-b-2 border-black bg-[#0A0F2C] cursor-pointer"
        >
          <img
            src={show.image}
            alt={show.uniqueTitle}
            className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-[#0A0F2C]/45 to-transparent" />

          
          <span className="font-display absolute top-3.5 left-3.5 -rotate-1 border-2 border-black bg-[#FF2E9A] px-3 py-1 text-[11px] uppercase text-white hard">
            {show.nightBadge}
          </span>

          
          <span className="font-display absolute top-3.5 right-3.5 border-2 border-black bg-[#D6F23A] px-3 py-1 text-xs uppercase text-[#0A0F2C] hard">
            FREE ENTRY
          </span>

          
          <div className="absolute bottom-3.5 inset-x-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFC400]">
              {show.timing} • {show.venue}
            </p>
            <h3 className="font-display mt-1 text-xl sm:text-2xl uppercase leading-tight text-white">
              {show.uniqueTitle}
            </h3>
          </div>
        </div>

        
        <div className="p-5">
          <p className="text-sm text-slate-200 leading-relaxed">{show.tagline}</p>

          
          <div className="mt-3.5 flex flex-wrap gap-2">
            {show.highlights.map((tag, idx) => (
              <span
                key={idx}
                className="border border-black bg-[#0A0F2C] px-2.5 py-1 text-[11px] font-bold text-[#D6F23A]"
              >
                ★ {tag}
              </span>
            ))}
          </div>

          
          <div className="mt-4 space-y-2 border-2 border-black bg-[#0A0F2C] p-3.5">
            <p className="font-display text-[11px] uppercase tracking-wider text-[#FFC400]">
              Performances, Songs & Roles Preview
            </p>
            {show.performances.slice(0, 3).map((act, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 border-b border-white/10 pb-2 last:border-none last:pb-0 text-xs"
              >
                <div>
                  <p className="font-bold text-white">{act.actTitle}</p>
                  <p className="text-[11px] text-slate-300">
                    {act.castAndRoles[0]?.name} —{" "}
                    <span className="text-[#FFC400]">{act.castAndRoles[0]?.role}</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[260px] sm:max-w-xs">
                    Songs: {act.songs.join(", ")}
                  </p>
                </div>
                <span className="shrink-0 border border-black bg-[#101A4D] px-2 py-0.5 text-[10px] font-bold text-[#D6F23A]">
                  {act.songs.length} Songs
                </span>
              </div>
            ))}
          </div>

          
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <span className="text-slate-300">
                Free Passes Claimed: {liveBooked} / {show.maxSeats}
              </span>
              <span className={seatsLeft < 40 ? "text-[#E8263D]" : "text-[#D6F23A]"}>
                {isSoldOut ? "Full" : `${seatsLeft} seats left`}
              </span>
            </div>
            <div className="h-2.5 w-full border border-black bg-[#0A0F2C]">
              <div
                style={{ width: `${fillPercent}%` }}
                className="h-full bg-gradient-to-r from-[#D6F23A] via-[#FFC400] to-[#FF2E9A]"
              />
            </div>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-2 gap-3 border-t-2 border-black bg-[#0A0F2C] p-4">
        <button
          type="button"
          onClick={() => onReadDetails(show)}
          className="font-display border-2 border-black bg-white py-2.5 px-3 text-xs uppercase text-[#0A0F2C] transition hover:bg-[#FFC400] cursor-pointer"
        >
          Read Lineup & Roles
        </button>

        {isRegistered ? (
          <div className="font-display border-2 border-black bg-[#D6F23A] py-2.5 px-3 text-center text-xs uppercase text-[#0A0F2C]">
            ✓ Free Pass Claimed
          </div>
        ) : isSoldOut ? (
          <div className="font-display border-2 border-black bg-[#E8263D] py-2.5 px-3 text-center text-xs uppercase text-white">
            Passes Full
          </div>
        ) : (
          <button
            type="button"
            disabled={isClaiming}
            onClick={() => onClaimFree(show)}
            className="font-display border-2 border-black bg-[#FF2E9A] py-2.5 px-3 text-xs uppercase text-white transition hover:bg-[#2447FF] disabled:opacity-50 cursor-pointer"
          >
            {isClaiming ? "Claiming..." : "Claim Free Pass"}
          </button>
        )}
      </div>
    </div>
  );
}

export default NightShowCard;