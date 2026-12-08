import { FEST_EVENTS } from "../data/eventsData.js";

function PassesWallet({ user, registrations, onBrowseEvents }) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl">Your passes</h2>
          <p className="mt-1 text-sm text-slate-300">Show your receipt ID at the venue desk to check in.</p>
        </div>
        <button onClick={onBrowseEvents} className="btn-lime font-display self-start px-4 py-2.5 text-xs sm:self-auto cursor-pointer">
          + Add more events
        </button>
      </div>

      {registrations.length === 0 ? (
        <div className="border-2 border-dashed border-white/30 bg-[#101A4D] p-10 text-center sm:p-14">
          <p className="font-display text-2xl">No passes yet</p>
          <p className="mx-auto mb-6 mt-2 max-w-sm text-sm text-slate-300">Pick any event from ₹15 to ₹100, pay, and your pass shows up here.</p>
          <button onClick={onBrowseEvents} className="btn-pink font-display px-6 py-3 text-sm cursor-pointer">Browse events</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {registrations.map((reg, n) => (
            <div key={reg._id || reg.paymentId}
              className={`relative border-2 border-black bg-[#F6F3E8] text-[#0A0F2C] shadow-[6px_6px_0_#000] ${n % 2 ? "md:rotate-[.6deg]" : "md:-rotate-[.6deg]"}`}>
              <div className="flex items-center justify-between border-b-2 border-black bg-[#D6F23A] px-5 py-2.5">
                <span className="font-display text-xs">FEST 2027 · OFFICIAL PASS</span>
                <span className="border-2 border-black bg-[#0A0F2C] px-2.5 py-0.5 text-[11px] font-bold text-[#D6F23A]">{reg.paymentStatus || "PAID"}</span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] text-slate-600">Attendee</p>
                    <p className="text-lg font-bold">{user.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-600">Paid</p>
                    <p className="font-display text-xl text-[#E8263D]">₹{reg.totalAmount}</p>
                  </div>
                </div>

                
                <div className="relative -mx-5 my-5 border-t-2 border-dashed border-black/50">
                  <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-black bg-[#0A0F2C]" />
                  <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border-2 border-black bg-[#0A0F2C]" />
                </div>

                <div className="mb-4 space-y-2.5">
                  {reg.events.map((ev, idx) => {
                    const meta = FEST_EVENTS.find((i) => i.id === ev.eventId);
                    return (
                      <div key={`${ev.eventId}-${idx}`} className="flex items-center justify-between gap-3 border-2 border-black bg-white p-2 text-sm">
                        <div className="flex min-w-0 items-center gap-3">
                          {meta?.image && <img src={meta.image} alt="" className="h-11 w-11 shrink-0 border border-black object-cover" />}
                          <div className="min-w-0">
                            <p className="truncate font-bold">{ev.title}</p>
                            <p className="truncate text-xs text-slate-600">{meta ? `${meta.venue} · ${meta.timing}` : ev.category}</p>
                          </div>
                        </div>
                        <span className="font-display shrink-0 text-xs">₹{ev.fee}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t-2 border-black/20 pt-3 text-xs text-slate-600">
                  <span>Receipt <code className="break-all font-mono font-bold text-[#0A0F2C]">{reg.paymentId}</code></span>
                  {reg.createdAt && <span>{new Date(reg.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</span>}
                </div>
              </div>
              <div className="checker" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export default PassesWallet;