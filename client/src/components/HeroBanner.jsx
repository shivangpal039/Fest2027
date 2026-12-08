const TICKER = ["Entry ₹15 to ₹100", "Prize pool grows with every signup", "Up to 500 seats per event", "Day 1 + Day 2 live", "Dean, faculty & student jury"];

function HeroBanner({ totalEvents, totalSeats, passCount, onExploreClick, onPassesClick }) {
  return (
    <section className="relative mb-10 overflow-hidden border-2 border-black bg-[#2447FF] hard">
      <div className="halftone pointer-events-none absolute inset-0 opacity-60" />
      <img
        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80"
        alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-multiply"
      />

      <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="font-marker text-xl text-[#FFC400] -rotate-2">Energy. Hype. Impact.</p>
          <h1 className="font-display mt-2 text-[clamp(3.2rem,12vw,7.5rem)] leading-[.88]">
            <span className="outline-text block">FEST</span>
            <span className="block text-[#D6F23A] [text-shadow:4px_4px_0_#000]">2027</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
            Pick your games, check the rules and jury, watch the prize pool grow live, then lock your seat from just ₹15.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onExploreClick} className="btn-lime font-display px-6 py-3 text-sm cursor-pointer">
              Browse {totalEvents} events
            </button>
            <button onClick={onPassesClick} className="btn-pink font-display px-6 py-3 text-sm cursor-pointer">
              My passes ({passCount})
            </button>
          </div>
        </div>

        
        <div className="relative mx-auto h-72 w-full max-w-sm sm:h-80">
          <div className="absolute left-2 top-4 w-44 rotate-[-6deg] bg-[#F6F3E8] p-2 pb-8 hard sm:w-52">
            <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=70" alt="" className="h-36 w-full object-cover grayscale sm:h-44" />
            <p className="font-marker absolute bottom-1.5 left-3 text-sm text-[#0A0F2C]">Day 1 • Live</p>
          </div>
          <div className="absolute right-0 top-20 w-40 rotate-[5deg] bg-[#F6F3E8] p-2 pb-8 hard sm:w-48">
            <img src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=500&q=70" alt="" className="h-32 w-full object-cover sm:h-40" />
            <p className="font-marker absolute bottom-1.5 right-3 text-sm text-[#0A0F2C]">Day 2</p>
          </div>
          <div className="starburst wiggle font-display absolute -bottom-2 left-6 flex h-32 w-32 items-center justify-center bg-[#FFC400] text-center text-[#0A0F2C] leading-tight">
            <span className="text-sm">₹15–100<br /><span className="text-[10px]">entry</span></span>
          </div>
        </div>
      </div>

      
      <div className="relative grid grid-cols-3 border-t-2 border-black bg-[#0A0F2C] text-center">
        {[["₹15–100", "Pass tiers"], [totalSeats.toLocaleString(), "Total seats"], [passCount, "Your bookings"]].map(([v, l], i) => (
          <div key={l} className={`px-2 py-3 ${i ? "border-l-2 border-black" : ""}`}>
            <p className="font-display text-lg text-[#D6F23A] sm:text-2xl">{v}</p>
            <p className="text-[11px] text-slate-400">{l}</p>
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden bg-[#D6F23A] py-1.5 text-[#0A0F2C]" aria-hidden="true">
        <div className="marquee font-display text-xs">
          {[...TICKER, ...TICKER].map((t, i) => <span key={i} className="mx-6 whitespace-nowrap">✦ {t}</span>)}
        </div>
      </div>
      <div className="checker" />
    </section>
  );
}
export default HeroBanner;