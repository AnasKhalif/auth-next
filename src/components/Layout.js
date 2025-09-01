import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function Layout({ children, title = "Dashboard" }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const toggleSidebar = () => {
    if (window.innerWidth >= 768) {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="h-screen bg-body font-sans text-[13px] text-slate-700 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 md:hidden"
            onClick={closeMobileMenu}
          ></div>
        )}

        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside
            className={`${
              sidebarCollapsed ? "w-[88px]" : "w-[275px]"
            } h-full shrink-0 bg-white shadow-[0_10px_20px_0_#404C9733] flex flex-col pt-2 pr-6 pb-4 pl-6 gap-4 z-50 md:static fixed transform transition-transform duration-300 ${
              mobileMenuOpen
                ? "translate-x-0"
                : "md:translate-x-0 -translate-x-full"
            }`}
          >
            {/* Collapse Button */}
            <div className="flex items-center justify-between collapse-wrapper">
              <div className="pt-1 logo-wrapper">
                {/* Logo Desktop */}
                <div className="relative">
                  <div className="h-[52px] pr-6 flex items-center">
                    <h1
                      className={`text-slate-800 font-bold transition-all duration-300 ${
                        sidebarCollapsed ? "text-xl" : "text-2xl"
                      }`}
                    >
                      {sidebarCollapsed ? "SC" : "SonCorp"}
                    </h1>
                  </div>
                </div>
              </div>
              <div className="hidden md:block absolute top-3 right-0 translate-x-1/2 w-12 h-12 rounded-r-full bg-white flex items-center justify-center p-2 shadow-[8px_0_24px_-8px_rgba(64,76,151,0.12)]">
                <button
                  onClick={toggleSidebar}
                  className="w-8 h-8 p-1 rounded-full border-[0.5px] border-black flex items-center justify-center text-slate-700 hover:bg-slate-50 transition"
                  aria-label="Toggle sidebar"
                >
                  <svg
                    className={`w-6 h-6 transition-transform duration-300 ${
                      sidebarCollapsed ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 6l-6 6 6 6"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Close Button */}
            <div className="md:hidden flex items-center justify-between mb-4">
              <h1 className="text-slate-800 font-bold text-xl">SonCorp</h1>
              <button
                onClick={closeMobileMenu}
                className="w-10 h-10 flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                aria-label="Tutup menu"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 6l12 12M18 6 6 18"
                  />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto">
              <div className="flex flex-col gap-2 pt-1">
                {/* Dashboard Menu */}
                <a
                  href="/dashboard"
                  className={`sidebar-menu-item w-full h-10 flex items-center gap-3 px-2 rounded-[4px] text-[15px] font-semibold transition duration-150 ${
                    router.pathname === "/dashboard"
                      ? "bg-[#2545AE] text-white"
                      : "text-slate-800 hover:bg-slate-50"
                  } ${sidebarCollapsed ? "justify-center" : ""}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2v0a2 2 0 002-2h14a2 2 0 012 2v0"
                    />
                  </svg>
                  {!sidebarCollapsed && (
                    <span className="nav-label">Dashboard</span>
                  )}
                </a>

                {/* Item Types Menu */}
                <a
                  href="/item-types"
                  className={`sidebar-menu-item w-full h-10 flex items-center gap-3 px-2 rounded-[4px] text-[15px] font-semibold transition duration-150 ${
                    router.pathname.startsWith("/item-types")
                      ? "bg-[#2545AE] text-white"
                      : "text-slate-800 hover:bg-slate-50"
                  } ${sidebarCollapsed ? "justify-center" : ""}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  {!sidebarCollapsed && (
                    <span className="nav-label">Tipe Item</span>
                  )}
                </a>

                {/* Rooms Menu */}
                <a
                  href="/rooms"
                  className={`sidebar-menu-item w-full h-10 flex items-center gap-3 px-2 rounded-[4px] text-[15px] font-semibold transition duration-150 ${
                    router.pathname.startsWith("/rooms")
                      ? "bg-[#2545AE] text-white"
                      : "text-slate-800 hover:bg-slate-50"
                  } ${sidebarCollapsed ? "justify-center" : ""}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2-2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  {!sidebarCollapsed && (
                    <span className="nav-label">Ruangan</span>
                  )}
                </a>

                {/* Transactions Menu */}
                <a
                  href="/transactions"
                  className={`sidebar-menu-item w-full h-10 flex items-center gap-3 px-2 rounded-[4px] text-[15px] font-semibold transition duration-150 ${
                    router.pathname.startsWith("/transactions")
                      ? "bg-[#2545AE] text-white"
                      : "text-slate-800 hover:bg-slate-50"
                  } ${sidebarCollapsed ? "justify-center" : ""}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  {!sidebarCollapsed && (
                    <span className="nav-label">Transaksi</span>
                  )}
                </a>
              </div>
            </nav>

            <div className="text-[11px] text-slate-400 mt-4">© 2025</div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <header className="h-[60px] md:h-[72px] bg-white border-b border-slate-200 flex items-center justify-between md:justify-end px-4 md:px-6">
              {/* Mobile Hamburger */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-200 text-slate-600 active:scale-95 transition"
                aria-label="Buka menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                </svg>
              </button>

              {/* Right Side */}
              <div className="flex items-center gap-2 md:gap-4">
                <div className="hidden md:flex items-center gap-4">
                  <button className="relative p-2 rounded-md text-slate-600">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 17h5l-5 5v-5zM9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center bg-[#EFF4FF] rounded-xl p-1 w-fit">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>

                  <div className="hidden md:flex items-center justify-center bg-white rounded-lg w-[132px] h-[40px] ml-1">
                    <span className="text-[15px] font-medium text-[#2545AE]">
                      {user?.name || "User"}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="hidden md:block p-2 text-[#2545AE] hover:bg-white/50 rounded-lg transition"
                    title="Logout"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              {children}
            </main>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(body) {
          margin: 0;
          padding: 0;
          font-family: "Outfit", "Inter", ui-sans-serif, system-ui;
        }
        :global(.bg-body) {
          background-color: #f5f7fc;
        }
        :global(.shadow-card) {
          box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05),
            0 0 0 1px rgba(16, 24, 40, 0.06);
        }
        :global(.text-primary-500) {
          color: #1f4ed8;
        }
        :global(.bg-primary-500) {
          background-color: #1f4ed8;
        }
        :global(.bg-primary-600) {
          background-color: #1842c0;
        }
        :global(.border-primary-500) {
          border-color: #1f4ed8;
        }
        :global(.focus\\:ring-primary-500) {
          --tw-ring-color: #1f4ed8;
        }
      `}</style>
    </>
  );
}
