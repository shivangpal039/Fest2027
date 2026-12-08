import { useEffect, useMemo, useState } from "react";
import { FEST_EVENTS } from "../data/eventsData.js";
import { EXCLUSIVE_NIGHT_SHOWS } from "../data/nightShowsData.js";
import { eventsApi } from "../api/apiClient.js";
import CustomCursor from "../components/CustomCursor.jsx";
import Navbar from "../components/Navbar.jsx";
import HeroBanner from "../components/HeroBanner.jsx";
import EventCard from "../components/EventCard.jsx";
import EventDetailsModal from "../components/EventDetailsModal.jsx";
import NightShowCard from "../components/NightShowCard.jsx";
import NightShowDetailsModal from "../components/NightShowDetailsModal.jsx";
import PassesWallet from "../components/PassesWallet.jsx";
import PaymentModal from "../components/PaymentModal.jsx";

const PRICE_TIERS = [
  { label: "All", value: "All" },
  { label: "₹15–20", value: "budget" },
  { label: "₹30–50", value: "mid" },
  { label: "₹75–100", value: "flagship" },
];

function Home({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("events");
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [readingEvent, setReadingEvent] = useState(null);
  const [readingNightShow, setReadingNightShow] = useState(null);
  const [claimingShowId, setClaimingShowId] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [toast, setToast] = useState(null);
  const [seatCounts, setSeatCounts] = useState({});

  const userId = user.id || user._id;

  const categories = useMemo(() => ["All", ...new Set(FEST_EVENTS.map((ev) => ev.category))], []);
  const registeredIds = useMemo(() => registrations.flatMap((reg) => reg.events.map((e) => e.eventId)), [registrations]);
  const totalSeatsAcrossFest = useMemo(
    () => [...FEST_EVENTS, ...EXCLUSIVE_NIGHT_SHOWS].reduce((s, ev) => s + ev.maxSeats, 0),
    []
  );

  const toggleEvent = (eventId) => {
    if (registeredIds.includes(eventId)) return;
    setSelectedIds((prev) => (prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]));
  };

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEST_EVENTS.filter((ev) => {
      const matchesCat = activeCategory === "All" || ev.category === activeCategory;
      const matchesPrice =
        priceRange === "All" ||
        (priceRange === "budget" && ev.fee <= 20) ||
        (priceRange === "mid" && ev.fee > 20 && ev.fee <= 50) ||
        (priceRange === "flagship" && ev.fee > 50);
      const matchesQuery =
        !q || [ev.title, ev.tagline, ev.venue, ev.category].some((f) => f.toLowerCase().includes(q));
      return matchesCat && matchesPrice && matchesQuery;
    });
  }, [activeCategory, priceRange, searchQuery]);

  const selectedEvents = useMemo(() => FEST_EVENTS.filter((ev) => selectedIds.includes(ev.id)), [selectedIds]);
  const totalAmount = useMemo(() => selectedEvents.reduce((s, ev) => s + ev.fee, 0), [selectedEvents]);

  const refreshFestData = () => {
    eventsApi.getLiveSeatCounts().then((d) => setSeatCounts(d.counts || {})).catch(() => {});
    if (userId) eventsApi.getUserRegistrations(userId).then((d) => setRegistrations(d.registrations || [])).catch(() => {});
  };

  useEffect(() => { refreshFestData(); }, [userId]);

  const handlePaymentSuccess = (newRegistration) => {
    setRegistrations((prev) => [newRegistration, ...prev]);
    setSelectedIds([]);
    setShowPayment(false);
    setToast({
      label: `${newRegistration.events.length} seat${newRegistration.events.length > 1 ? "s" : ""} booked!`,
      receiptId: newRegistration.paymentId,
    });
    setTimeout(() => setToast(null), 6000);
    refreshFestData();
  };

  const handleClaimFreeShow = async (show) => {
    if (registeredIds.includes(show.id) || claimingShowId) return;
    setClaimingShowId(show.id);

    try {
      const data = await eventsApi.claimFreePass(userId, {
        eventId: show.id,
        title: show.uniqueTitle,
        category: show.category,
        fee: 0,
      });

      setRegistrations((prev) => [data.registration, ...prev]);
      setToast({
        label: `Free pass claimed for ${show.uniqueTitle}!`,
        receiptId: data.registration.paymentId,
      });
      setTimeout(() => setToast(null), 6000);
      refreshFestData();
    } catch (err) {
      setToast({
        label: err.message || "Could not claim free pass",
        receiptId: "TRY AGAIN",
      });
      setTimeout(() => setToast(null), 5000);
    } finally {
      setClaimingShowId(null);
    }
  };

  const resetFilters = () => { setActiveCategory("All"); setPriceRange("All"); setSearchQuery(""); };

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-[#0A0F2C] pb-36 text-white selection:bg-[#D6F23A] selection:text-[#0A0F2C]">
      <CustomCursor />

      {/* background: halftone + soft colour glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="halftone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
        <div className="absolute -left-24 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#2447FF]/25 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#FF2E9A]/15 blur-3xl" />
      </div>

      <Navbar user={user} activeTab={activeTab} setActiveTab={setActiveTab} passCount={registeredIds.length} onLogout={onLogout} />

      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-32 sm:px-10 sm:pt-24">
        {toast && (
          <div role="status" className="mb-6 flex flex-col justify-between gap-3 border-2 border-black bg-[#D6F23A] px-5 py-3.5 text-sm text-[#0A0F2C] hard sm:flex-row sm:items-center">
            <span>
              <strong>{toast.label}</strong> Receipt:{" "}
              <code className="font-mono font-bold">{toast.receiptId}</code>
            </span>
            <button onClick={() => { setActiveTab("passes"); setToast(null); }}
              className="self-start border-2 border-black bg-[#0A0F2C] px-3.5 py-1.5 text-xs font-bold text-[#D6F23A] transition hover:bg-[#FF2E9A] hover:text-white sm:self-auto cursor-pointer">
              Open my passes
            </button>
          </div>
        )}

        <HeroBanner
          totalEvents={FEST_EVENTS.length + EXCLUSIVE_NIGHT_SHOWS.length}
          totalSeats={totalSeatsAcrossFest}
          passCount={registeredIds.length}
          onExploreClick={() => {
            setActiveTab("events");
            setTimeout(() => document.getElementById("exclusive-nights")?.scrollIntoView({ behavior: "smooth" }), 0);
          }}
          onPassesClick={() => setActiveTab("passes")}
        />

        {activeTab === "events" ? (
          <>
            {/* EXCLUSIVE TWO-NIGHT SHOWS SECTION (FREE FOR ALL STUDENTS) */}
            <section id="exclusive-nights" className="scroll-mt-24 mb-12">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b-2 border-black pb-3">
                <div>
                  <span className="font-display inline-block -rotate-1 border-2 border-black bg-[#FF2E9A] px-2.5 py-0.5 text-[11px] uppercase text-white hard mb-2">
                    Free For All Students • Claim Pass
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                    Exclusive <span className="text-[#D6F23A]">Two-Night Shows</span>
                  </h2>
                </div>
                <p className="text-xs font-bold text-slate-300">
                  Night 1: Campus Dance, Songs & Nataks • Night 2: Karan Aujla × Diljit Dosanjh
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                {EXCLUSIVE_NIGHT_SHOWS.map((show) => (
                  <NightShowCard
                    key={show.id}
                    show={show}
                    liveCount={seatCounts[show.id] || 0}
                    isRegistered={registeredIds.includes(show.id)}
                    isClaiming={claimingShowId === show.id}
                    onClaimFree={handleClaimFreeShow}
                    onReadDetails={setReadingNightShow}
                  />
                ))}
              </div>
            </section>

            {/* COMPETITIVE ARENA EVENTS SECTION */}
            <div id="arena-grid" className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b-2 border-black pb-3">
                <div>
                  <span className="font-display inline-block border-2 border-black bg-[#FFC400] px-2.5 py-0.5 text-[11px] uppercase text-[#0A0F2C] mb-2">
                    Win Cash Pools • ₹15–₹100
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                    Arena <span className="text-[#D6F23A]">Competitions</span>
                  </h2>
                </div>
              </div>

              <div className="mb-7 space-y-4">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games, quizzes, rules or venues"
                  aria-label="Search events"
                  className="w-full border-2 border-black bg-[#101A4D] px-4 py-3 text-sm placeholder-slate-400 shadow-[4px_4px_0_#000] focus:border-[#D6F23A] focus:outline-none"
                />

                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                    {categories.map((cat) => (
                      <button key={cat} onClick={() => setActiveCategory(cat)} aria-pressed={activeCategory === cat}
                        className={`shrink-0 border-2 border-black px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                          activeCategory === cat ? "bg-[#D6F23A] text-[#0A0F2C] hard" : "bg-[#101A4D] text-slate-200 hover:bg-[#2447FF]"}`}>
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-1 self-start border-2 border-black bg-[#101A4D] p-1">
                    <span className="px-2 text-[11px] text-slate-400">Entry</span>
                    {PRICE_TIERS.map((t) => (
                      <button key={t.value} onClick={() => setPriceRange(t.value)} aria-pressed={priceRange === t.value}
                        className={`px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                          priceRange === t.value ? "bg-[#FF2E9A] text-white" : "text-slate-300 hover:text-white"}`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-400">{filteredEvents.length} event{filteredEvents.length !== 1 && "s"} shown</p>
              </div>

              {filteredEvents.length === 0 ? (
                <div className="border-2 border-dashed border-white/30 bg-[#101A4D] p-12 text-center">
                  <p className="font-display text-xl">No events match</p>
                  <p className="mb-5 mt-1 text-sm text-slate-300">Try a different category, price range or search word.</p>
                  <button onClick={resetFilters} className="btn-lime font-display px-5 py-2.5 text-xs cursor-pointer">Clear filters</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      liveCount={seatCounts[event.id] || 0}
                      isSelected={selectedIds.includes(event.id)}
                      isRegistered={registeredIds.includes(event.id)}
                      onToggleSelect={toggleEvent}
                      onReadDetails={setReadingEvent}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <PassesWallet user={user} registrations={registrations} onBrowseEvents={() => setActiveTab("events")} />
        )}
      </main>

      {/* checkout dock (for paid arena events) */}
      {activeTab === "events" && selectedEvents.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
          <div className="mx-auto flex max-w-4xl flex-col justify-between gap-3 border-2 border-black bg-[#101A4D] px-4 py-3 shadow-[6px_6px_0_#D6F23A] sm:flex-row sm:items-center sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="font-display flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-[#FFC400] text-[#0A0F2C]">{selectedEvents.length}</div>
              <div className="min-w-0">
                <p className="truncate text-xs text-slate-300">{selectedEvents.map((e) => `${e.title} (₹${e.fee})`).join(" • ")}</p>
                <p className="font-display text-lg text-[#D6F23A]">Total ₹{totalAmount}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button onClick={() => setSelectedIds([])} className="border-2 border-white/40 px-3.5 py-2.5 text-xs font-bold transition hover:bg-white hover:text-[#0A0F2C] cursor-pointer">Clear</button>
              <button onClick={() => setShowPayment(true)} className="btn-pink font-display flex-1 px-6 py-2.5 text-sm sm:flex-initial cursor-pointer">
                Pay ₹{totalAmount} & book
              </button>
            </div>
          </div>
        </div>
      )}

      {readingEvent && (
        <EventDetailsModal
          event={readingEvent}
          liveCount={seatCounts[readingEvent.id] || 0}
          isSelected={selectedIds.includes(readingEvent.id)}
          isRegistered={registeredIds.includes(readingEvent.id)}
          onClose={() => setReadingEvent(null)}
          onToggleSelect={toggleEvent}
        />
      )}

      {readingNightShow && (
        <NightShowDetailsModal
          show={readingNightShow}
          liveCount={seatCounts[readingNightShow.id] || 0}
          isRegistered={registeredIds.includes(readingNightShow.id)}
          isClaiming={claimingShowId === readingNightShow.id}
          onClose={() => setReadingNightShow(null)}
          onClaimFree={handleClaimFreeShow}
        />
      )}

      {showPayment && (
        <PaymentModal user={user} selectedEvents={selectedEvents} totalAmount={totalAmount}
          onClose={() => setShowPayment(false)} onSuccess={handlePaymentSuccess} />
      )}
    </div>
  );
}
export default Home;