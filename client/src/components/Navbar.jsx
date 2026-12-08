import { useState, useEffect, useRef } from "react";

function Navbar({ user, activeTab, setActiveTab, passCount, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dropdownRef = useRef(null);

  const avatarUrl = user?.avatar || user?.picture;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const tab = (id) =>
    `px-4 py-2 text-xs sm:text-sm font-display uppercase border-2 border-black transition cursor-pointer ${
      activeTab === id
        ? "bg-[#D6F23A] text-[#0A0F2C] hard"
        : "bg-[#101A4D] text-white hover:bg-[#2447FF]"
    }`;

  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b-2 border-black bg-[#0A0F2C]/95 backdrop-blur-xl">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-10">
    
        <button
          onClick={() => setActiveTab("events")}
          className="flex items-center gap-2.5 cursor-pointer"
          aria-label="Fest 2027 home"
        >
          <span className="font-display -rotate-3 border-2 border-black bg-[#FF2E9A] px-2 py-1 text-sm text-white hard">
            F27
          </span>
          <span className="font-display text-lg leading-none text-white sm:text-xl">
            FEST <span className="text-[#D6F23A]">2027</span>
          </span>
        </button>

        
        <div className="order-3 flex w-full gap-2 sm:order-none sm:w-auto">
          <button
            onClick={() => setActiveTab("events")}
            className={`${tab("events")} flex-1 sm:flex-none`}
          >
            Events
          </button>
          <button
            onClick={() => setActiveTab("passes")}
            className={`${tab("passes")} flex flex-1 items-center justify-center gap-2 sm:flex-none`}
          >
            <span>My Passes</span>
            {passCount > 0 && (
              <span className="rounded-full bg-[#FF2E9A] px-1.5 text-[10px] text-white">
                {passCount}
              </span>
            )}
          </button>
        </div>

        
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle profile menu"
            className={`flex items-center gap-2 border-2 border-black px-2.5 py-1 transition cursor-pointer ${
              menuOpen
                ? "bg-[#D6F23A] text-[#0A0F2C] hard"
                : "bg-[#101A4D] text-white hover:bg-[#2447FF]"
            }`}
          >
            {avatarUrl && !imgError ? (
              <img
                src={avatarUrl}
                alt={user?.name || "User"}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-8 w-8 rounded-full border-2 border-black object-cover"
              />
            ) : (
              <div className="font-display flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-[#FFC400] text-sm text-[#0A0F2C]">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
            <span className="hidden text-xs font-bold sm:inline">
              {user?.name?.split(" ")[0] || "Profile"}
            </span>
            <svg
              className={`h-3.5 w-3.5 transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          
          {menuOpen && (
            <div className="absolute right-0 mt-2.5 w-72 border-2 border-black bg-[#101A4D] p-4 text-white hard z-50">
              <div className="flex items-center gap-3 border-b-2 border-black pb-3">
                {avatarUrl && !imgError ? (
                  <img
                    src={avatarUrl}
                    alt={user?.name || "User"}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-11 w-11 shrink-0 rounded-full border-2 border-[#D6F23A] object-cover"
                  />
                ) : (
                  <div className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#FFC400] text-lg text-[#0A0F2C]">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-white">
                    {user?.name || "Fest Participant"}
                  </p>
                  <p className="truncate text-xs text-slate-300">
                    {user?.email || "student@fest2027.in"}
                  </p>
                </div>
              </div>

              
              <div className="my-3 flex items-center justify-between border-2 border-black bg-[#0A0F2C] px-3 py-2 text-xs">
                <span className="font-bold uppercase text-slate-300">Issued Passes</span>
                <span className="font-display border border-black bg-[#FFC400] px-2 py-0.5 text-[#0A0F2C]">
                  {passCount} {passCount === 1 ? "Pass" : "Passes"}
                </span>
              </div>

              
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                className="font-display w-full border-2 border-black bg-[#E8263D] py-2.5 text-xs uppercase tracking-wider text-white transition hover:bg-white hover:text-[#0A0F2C] hard cursor-pointer"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;