
import { useMemo, useState } from 'react';
import {
  Gamepad2,
  Trophy,
  Sparkles,
  Puzzle,
  Brain,
  Car,
  CircleDot,
  Star,
  Home,
  Clock3,
  Users,
  Swords,
  Compass,
  LayoutGrid,
  Layers,
  MousePointerClick,
  Crosshair,
  BookA,
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  Lightbulb,
  Bell,
  Search,
} from 'lucide-react';

import { useApp } from '../context';

// --------------------------------------------------
// GAME DATA
// --------------------------------------------------

const games = [
  {
    id: 1,
    name: 'Puzzle Challenge',
    category: 'Puzzle',
    description: 'Solve interesting puzzles and test your thinking.',
    icon: Puzzle,
    badge: 'Popular',
    theme: 'puzzle',
  },
  {
    id: 2,
    name: 'Brain Trainer',
    category: 'Brain',
    description: 'Improve your memory and logical thinking.',
    icon: Brain,
    badge: 'Featured',
    theme: 'brain',
  },
  {
    id: 3,
    name: 'Racing Challenge',
    category: 'Racing',
    description: 'Enjoy an exciting racing challenge.',
    icon: Car,
    badge: 'New',
    theme: 'racing',
  },
  {
    id: 4,
    name: 'Classic Arcade',
    category: 'Arcade',
    description: 'Enjoy classic arcade-style entertainment.',
    icon: Gamepad2,
    badge: 'Popular',
    theme: 'arcade',
  },
  {
    id: 5,
    name: 'Number Challenge',
    category: 'Brain',
    description: 'Test your number skills with fun challenges.',
    icon: CircleDot,
    badge: 'New',
    theme: 'numbers',
  },
  {
    id: 6,
    name: 'Logic Master',
    category: 'Puzzle',
    description: 'Challenge yourself with logic-based puzzles.',
    icon: Lightbulb,
    badge: 'Featured',
    theme: 'logic',
  },
];

// --------------------------------------------------
// SIDEBAR MENU
// --------------------------------------------------

const menuItems = [
  { label: 'Home', icon: Home, type: 'all' },
  { label: 'Recently Played', icon: Clock3, type: 'recent' },
  { label: 'New & Updated', icon: Sparkles, type: 'new' },
  { label: 'Multiple User', icon: Users, type: 'multiplayer' },
  { label: 'Actions', icon: Swords, type: 'category', category: 'Actions' },
  { label: 'Adventures', icon: Compass, type: 'category', category: 'Adventures' },
  { label: 'Arcade', icon: Gamepad2, type: 'category', category: 'Arcade' },
  { label: 'Board', icon: LayoutGrid, type: 'category', category: 'Board' },
  { label: 'Card', icon: Layers, type: 'category', category: 'Card' },
  { label: 'Clicker', icon: MousePointerClick, type: 'category', category: 'Clicker' },
  { label: 'Driving', icon: Car, type: 'category', category: 'Driving' },
  { label: 'Puzzle', icon: Puzzle, type: 'category', category: 'Puzzle' },
  { label: 'Shooting', icon: Crosshair, type: 'category', category: 'Shooting' },
  { label: 'Sports', icon: Trophy, type: 'category', category: 'Sports' },
  { label: 'Words', icon: BookA, type: 'category', category: 'Words' },
];

// --------------------------------------------------
// GAME THUMBNAIL
// --------------------------------------------------

function GameArtwork({ game }) {
  const Icon = game.icon;

  return (
    <div className={`game-artwork game-artwork-${game.theme}`}>
      <div className="game-artwork-circle game-artwork-circle-one" />
      <div className="game-artwork-circle game-artwork-circle-two" />

      {game.theme === 'numbers' ? (
        <div className="number-artwork">
          <span>1</span>
          <span>2</span>
          <span>3</span>
        </div>
      ) : (
        <div className="game-artwork-icon">
          <Icon
            size={game.theme === 'arcade' ? 76 : 68}
            strokeWidth={1.7}
          />
        </div>
      )}

      <Sparkles className="game-artwork-sparkle" size={17} />
    </div>
  );
}

// --------------------------------------------------
// GAME CARD
// --------------------------------------------------

function GameCard({ game }) {
  const Icon = game.icon;

  return (
    <article className="group relative flex min-w-0 items-center gap-3 rounded-[18px] border border-[#E0E9F8] bg-white p-2.5 shadow-[0_2px_9px_rgba(0,35,90,0.045)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8D2F5] hover:shadow-[0_7px_20px_rgba(0,35,90,0.10)] sm:gap-3 sm:p-3">

      {/* Thumbnail */}
      <div className="h-[112px] w-[112px] shrink-0 overflow-hidden rounded-xl sm:h-[120px] sm:w-[135px]">
        <GameArtwork game={game} />
      </div>

      {/* Game information */}
      <div className="min-w-0 flex-1 self-stretch py-1 pr-6">
        <h3 className="line-clamp-1 text-[14px] font-extrabold tracking-tight text-[#001F59] sm:text-[16px]">
          {game.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.45] text-[#435575] sm:text-[13px]">
          {game.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FF] px-2.5 py-1 text-[10px] font-extrabold text-[#003478]">
            <Icon size={11} />
            {game.category}
          </span>

          <span className="rounded-full bg-[#FFF0F1] px-2.5 py-1 text-[10px] font-extrabold text-[#D90012]">
            {game.badge}
          </span>
        </div>
      </div>

      {/* Favourite star */}
      <span
        aria-label="Featured game"
        className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center text-[#D90012]"
      >
        <Star size={21} fill="currentColor" strokeWidth={1.5} />
      </span>
    </article>
  );
}

// --------------------------------------------------
// MAIN GAMES PAGE
// --------------------------------------------------

export default function GamesPage() {
  const { navigate } = useApp();

  const [activeMenu, setActiveMenu] = useState('Home');
  const [menuExpanded, setMenuExpanded] = useState(false);
  const [search, setSearch] = useState('');
  const [headerPanel, setHeaderPanel] = useState(null);

  // ------------------------------------------------
  // FILTER GAMES
  // ------------------------------------------------

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const selected = menuItems.find(
        (item) => item.label === activeMenu
      );

      let matchesCategory = true;

      if (selected?.type === 'new') {
        matchesCategory = game.badge === 'New';
      } else if (
        selected?.type === 'recent' ||
        selected?.type === 'multiplayer'
      ) {
        matchesCategory = false;
      } else if (selected?.type === 'category') {
        if (selected.category === 'Puzzle') {
          matchesCategory =
            game.category === 'Puzzle' ||
            game.category === 'Brain';
        } else if (selected.category === 'Driving') {
          matchesCategory = game.category === 'Racing';
        } else {
          matchesCategory = game.category === selected.category;
        }
      }

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        `${game.name} ${game.description} ${game.category}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeMenu, search]);

  // ------------------------------------------------
  // ACTIONS
  // ------------------------------------------------

  const chooseMenu = (item) => {
    setActiveMenu(item.label);
    setHeaderPanel(null);
  };

  const resetGames = () => {
    setActiveMenu('Home');
    setSearch('');
    setHeaderPanel(null);
  };

  const toggleHeaderPanel = (panel) => {
    setHeaderPanel((current) =>
      current === panel ? null : panel
    );
  };

  // ------------------------------------------------
  // PAGE LAYOUT
  // ------------------------------------------------

  return (
    <div className="msr-games-page flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-white text-[#001F59]">

      {/* ==========================================
          TOP HEADER
          Left: Home icon + logo
          Center: Search
          Right: Players + Notifications
      =========================================== */}

      <header className="games-top-header relative z-40 shrink-0 px-3 py-3 sm:px-5 lg:px-6">

        <div className="games-header-layout">

          {/* LEFT: HOME ICON + LOGO */}
          <div className="games-header-brand">

            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              title="Back to Home"
              aria-label="Back to Home"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="flex shrink-0 items-center gap-1.5">
              <Gamepad2
                size={34}
                strokeWidth={2.5}
                className="text-white"
              />

              <div className="whitespace-nowrap text-[20px] font-black italic tracking-tight text-white sm:text-[25px]">
                MSR <span className="text-[#FF525F]">GAMES</span>
              </div>
            </div>
          </div>

          {/* CENTER: SEARCH BAR */}
          <label className="games-header-search flex h-10 min-w-0 items-center gap-2 rounded-full border border-white/35 bg-white px-3 shadow-sm transition focus-within:ring-2 focus-within:ring-white/40">
            <Search
              size={18}
              className="shrink-0 text-[#07347F]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search games..."
              aria-label="Search games"
              className="w-full min-w-0 bg-transparent text-sm font-medium text-[#001F59] outline-none placeholder:text-slate-400"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
              >
                <X size={14} />
              </button>
            )}
          </label>

          {/* RIGHT: ACTION ICONS */}
          <div className="games-header-actions relative flex shrink-0 items-center justify-end gap-2">

            {/* Multiple Players */}
            <button
              type="button"
              onClick={() => toggleHeaderPanel('players')}
              aria-label="Multiple players"
              aria-expanded={headerPanel === 'players'}
              title="Multiple players"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                headerPanel === 'players'
                  ? 'bg-white text-[#07347F]'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <Users size={22} />
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => toggleHeaderPanel('notifications')}
              aria-label="Notifications"
              aria-expanded={headerPanel === 'notifications'}
              title="Notifications"
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
                headerPanel === 'notifications'
                  ? 'bg-white text-[#07347F]'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <Bell size={22} />

              <span className="absolute right-[7px] top-[6px] h-2 w-2 rounded-full border border-[#07347F] bg-[#FF5361]" />
            </button>
          </div>
        </div>

        {/* HEADER DROPDOWN PANELS */}
        {headerPanel && (
          <div className="absolute right-3 top-full z-50 mt-2 w-[270px] rounded-2xl border border-slate-200 bg-white p-4 text-[#001F59] shadow-xl sm:right-6">

            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">
                {headerPanel === 'players'
                  ? 'Multiple Players'
                  : 'Notifications'}
              </h3>

              <button
                type="button"
                onClick={() => setHeaderPanel(null)}
                aria-label="Close panel"
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
              >
                <X size={16} />
              </button>
            </div>

            {headerPanel === 'players' ? (
              <div className="rounded-xl bg-blue-50 p-3">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#07347F] text-white">
                  <Users size={21} />
                </div>

                <p className="text-xs font-bold text-[#07347F]">
                  Play together!
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Multiplayer games and challenges are coming soon to MSR Games.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setActiveMenu('Multiple User');
                    setHeaderPanel(null);
                  }}
                  className="mt-3 rounded-full bg-[#07347F] px-3 py-2 text-[10px] font-bold text-white hover:bg-[#001F59]"
                >
                  View multiplayer games
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-blue-50 p-3">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#07347F] text-white">
                  <Bell size={20} />
                </div>

                <p className="text-xs font-bold text-[#07347F]">
                  You're all caught up!
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  There are no new Games Zone notifications right now.
                </p>
              </div>
            )}
          </div>
        )}
      </header>

      {/* ==========================================
          FIXED SIDEBAR + INDEPENDENT SCROLL AREA
      =========================================== */}

      <div className="flex min-h-0 flex-1 items-stretch gap-3 overflow-hidden px-3 pb-3 pt-3 sm:gap-5 sm:px-5 lg:px-6">

        {/* LEFT CATEGORY SIDEBAR */}
        <aside
          onMouseEnter={() => setMenuExpanded(true)}
          onMouseLeave={() => setMenuExpanded(false)}
          className={`relative z-20 hidden h-full min-h-0 shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E4ECF8] bg-white p-2 shadow-[0_2px_12px_rgba(0,40,100,0.05)] transition-[width] duration-200 md:flex ${
            menuExpanded ? 'w-[220px]' : 'w-[60px]'
          }`}
        >
          <div className="flex min-h-[42px] shrink-0 items-center justify-center">
            {menuExpanded ? (
              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
                Game Categories
              </span>
            ) : (
              <Menu size={20} className="text-[#07347F]" />
            )}
          </div>

          <nav
            className={`games-sidebar-nav min-h-0 flex-1 space-y-1 ${
              menuExpanded
                ? 'overflow-y-auto pr-1'
                : 'overflow-y-hidden'
            }`}
          >
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  title={!menuExpanded ? item.label : undefined}
                  onClick={() => chooseMenu(item)}
                  className={`flex h-[47px] w-full shrink-0 items-center rounded-xl transition-all ${
                    menuExpanded
                      ? 'gap-3 px-3'
                      : 'justify-center px-0'
                  } ${
                    active
                      ? 'bg-[#D90012] text-white shadow-sm'
                      : 'text-[#07347F] hover:bg-[#EAF3FF]'
                  }`}
                >
                  <Icon
                    size={22}
                    strokeWidth={2}
                    className="shrink-0"
                  />

                  {menuExpanded && (
                    <span className="truncate text-xs font-bold">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* MIDDLE / RIGHT SCROLLING CONTENT */}
        <main className="games-content-scroll min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-1">

          {/* PAGE INTRODUCTION */}
<section className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1 pt-2 sm:mb-5 sm:px-3">

  <div>
    <div className="mb-1 flex items-center gap-1.5 text-[12px] font-extrabold tracking-tight text-[#07347F] sm:text-[14px]">
      <Sparkles
        size={17}
        fill="#07347F"
        strokeWidth={1.5}
      />
      MSR NEWS Entertainment
    </div>

    <h1 className="text-[34px] font-black italic leading-[1.05] tracking-[-0.045em] text-[#07347F] sm:text-[42px] lg:text-[48px]">
      Games <span className="text-[#D90012]">Zone</span>
    </h1>

    <p className="mt-1.5 text-[12px] font-medium text-[#526381] sm:text-[14px]">
      Take a break and enjoy some fun challenges.
    </p>
  </div>

  {/* Compact destination card */}
  <div className="flex min-w-[175px] items-center gap-3 rounded-[15px] border border-[#E4ECF8] bg-white px-3 py-3 shadow-[0_3px_10px_rgba(0,40,100,0.06)]">

    <Trophy
      size={32}
      fill="#D90012"
      stroke="#D90012"
      strokeWidth={1.5}
    />

    <div>
      <p className="text-[11px] font-medium text-[#526381]">
        Your destination
      </p>

      <p className="text-[15px] font-black tracking-tight text-[#001F59]">
        Play &amp; Enjoy
      </p>
    </div>
  </div>
</section>

          {/* FEATURED GAME BANNER */}
          <section className="featured-game-banner relative isolate mb-6 min-h-[195px] overflow-hidden rounded-[20px] text-white shadow-[0_5px_15px_rgba(0,35,100,0.12)] sm:min-h-[210px]">

            <div className="featured-blue-wave" />
            <div className="featured-red-wave" />
            <div className="featured-light-wave" />

            <div className="featured-controller-area">
              <div className="featured-controller-circle" />

              <div className="featured-controller">
                <Gamepad2 size={145} strokeWidth={1.3} />
              </div>

              <Sparkles
                className="absolute right-[17%] top-[16%] text-white"
                size={27}
              />

              <Star
                className="absolute bottom-[20%] left-[20%] fill-white text-white"
                size={20}
              />

              <Star
                className="absolute right-[43%] top-[13%] fill-[#D90012] text-[#D90012]"
                size={23}
              />
            </div>

            <div className="relative z-10 flex min-h-[195px] max-w-[510px] flex-col justify-center px-6 py-4 sm:min-h-[210px] sm:px-10 lg:px-14">

              <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#D8F2FF] px-3 py-1.5 text-[11px] font-black uppercase tracking-wide text-[#003478]">
                <Sparkles size={14} fill="#003478" />
                Featured Game
              </div>

              <h2 className="text-[30px] font-black leading-tight tracking-tight sm:text-[37px]">
                Brain Trainer
              </h2>

              <p className="mt-1 max-w-[310px] text-[15px] font-medium leading-[1.45] text-white sm:text-[17px]">
                Improve your memory and logical thinking.
              </p>

              <button
                type="button"
                onClick={resetGames}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#D90012] px-6 py-2.5 text-[13px] font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#B90010]"
              >
                Explore Games
                <ArrowUpRight size={17} />
              </button>
            </div>
          </section>

          {/* EXPLORE GAMES */}
          <section className="pb-5">

            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <h2 className="flex items-center gap-3 text-[23px] font-black tracking-tight text-[#07347F] sm:text-[27px]">
                <Gamepad2
                  size={35}
                  fill="#07347F"
                  className="text-[#07347F]"
                />
                Explore Games
              </h2>

              <span className="text-[13px] font-semibold text-[#526381] sm:text-[16px]">
                {filteredGames.length} games
              </span>
            </div>

            {/* Mobile categories */}
            <div className="mb-4 flex gap-2 overflow-x-auto pb-2 md:hidden">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => chooseMenu(item)}
                  className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold ${
                    activeMenu === item.label
                      ? 'bg-[#D90012] text-white'
                      : 'bg-white text-[#07347F] ring-1 ring-[#E0E9F8]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Game cards */}
            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {filteredGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#C9D9EE] bg-white px-5 py-14 text-center">

                <Gamepad2
                  size={40}
                  className="mx-auto mb-3 text-[#07347F]"
                />

                <h3 className="font-bold text-[#001F59]">
                  No games found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Try another search or category.
                </p>

                <button
                  type="button"
                  onClick={resetGames}
                  className="mt-4 rounded-full bg-[#07347F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#001F59]"
                >
                  View all games
                </button>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* ==========================================
          CUSTOM CSS
      =========================================== */}

      <style>{`
        .msr-games-page {
          font-family: Arial, Helvetica, sans-serif;
        }

        /* Three-part top header */
        .games-top-header {
          background: linear-gradient(
            105deg,
            #00132F 0%,
            #07347F 48%,
            #1266C3 100%
          );
        }

        .games-header-layout {
          display: grid;
          grid-template-columns: auto minmax(180px, 1fr) auto;
          align-items: center;
          gap: 18px;
          width: 100%;
        }

        .games-header-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .games-header-search {
          justify-self: center;
          width: min(100%, 440px);
        }

        .games-header-actions {
          justify-self: end;
        }

        /* Main content scrollbar */
        .games-content-scroll {
          scrollbar-width: thin;
          scrollbar-color: #dce7f6 transparent;
        }

        .games-content-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .games-content-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .games-content-scroll::-webkit-scrollbar-thumb {
          background: #dce7f6;
          border-radius: 20px;
        }

        .games-content-scroll::-webkit-scrollbar-thumb:hover {
          background: #bdcfe8;
        }

        /* Sidebar scrollbar */
        .games-sidebar-nav {
          scrollbar-width: thin;
          scrollbar-color: #dce7f6 transparent;
        }

        .games-sidebar-nav::-webkit-scrollbar {
          width: 4px;
        }

        .games-sidebar-nav::-webkit-scrollbar-track {
          background: transparent;
        }

        .games-sidebar-nav::-webkit-scrollbar-thumb {
          border-radius: 20px;
          background: #dce7f6;
        }

        .games-sidebar-nav::-webkit-scrollbar-thumb:hover {
          background: #bdcfe8;
        }

        /* Game thumbnail backgrounds */
        .game-artwork {
          position: relative;
          display: flex;
          width: 100%;
          height: 100%;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          isolation: isolate;
        }

        .game-artwork-puzzle {
          background:
            radial-gradient(circle at 75% 20%, #48b8ff 0%, transparent 32%),
            linear-gradient(135deg, #002a79, #087ee8 65%, #001c5b);
        }

        .game-artwork-brain {
          background:
            radial-gradient(circle at center, #53d5ff 0%, transparent 55%),
            linear-gradient(135deg, #00a9f5, #0075dc);
        }

        .game-artwork-racing {
          background:
            radial-gradient(circle at 70% 20%, #ff5364 0%, transparent 30%),
            linear-gradient(135deg, #001a5a, #0755b5 60%, #d90012);
        }

        .game-artwork-arcade {
          background:
            radial-gradient(circle at center, #4e9dff 0%, transparent 55%),
            linear-gradient(135deg, #001c5b, #0754b7);
        }

        .game-artwork-numbers {
          background:
            radial-gradient(circle at 50% 40%, #59c5ff 0%, transparent 55%),
            linear-gradient(135deg, #0074dc, #003478);
        }

        .game-artwork-logic {
          background:
            radial-gradient(circle at 50% 25%, #466de4 0%, transparent 55%),
            linear-gradient(135deg, #001943, #073c91);
        }

        .game-artwork-circle {
          position: absolute;
          z-index: -1;
          border: 2px solid rgba(255,255,255,0.18);
          border-radius: 50%;
        }

        .game-artwork-circle-one {
          width: 125px;
          height: 125px;
          right: -38px;
          top: -45px;
        }

        .game-artwork-circle-two {
          width: 95px;
          height: 95px;
          left: -35px;
          bottom: -35px;
        }

        .game-artwork-icon {
          display: flex;
          height: 82px;
          width: 82px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 22px;
          background: rgba(255,255,255,0.13);
          color: white;
          filter: drop-shadow(0 5px 7px rgba(0,0,0,0.2));
          transform: rotate(-5deg);
          transition: transform 0.25s ease;
        }

        .group:hover .game-artwork-icon {
          transform: rotate(0deg) scale(1.08);
        }

        .game-artwork-sparkle {
          position: absolute;
          right: 12px;
          top: 12px;
          color: rgba(255,255,255,0.8);
        }

        .number-artwork {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2px;
          transform: rotate(-8deg);
        }

        .number-artwork span {
          display: flex;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(255,255,255,0.45);
          border-radius: 50%;
          color: white;
          font-size: 25px;
          font-weight: 900;
          box-shadow: 0 6px 12px rgba(0,0,0,0.25);
        }

        .number-artwork span:nth-child(1) {
          background: linear-gradient(135deg, #ff6c70, #c90019);
          transform: translateY(8px);
        }

        .number-artwork span:nth-child(2) {
          background: linear-gradient(135deg, #ffcf49, #e99b00);
          transform: translateY(-9px);
        }

        .number-artwork span:nth-child(3) {
          background: linear-gradient(135deg, #36d68c, #008e54);
          transform: translateY(8px);
        }

        /* Featured banner */
        .featured-game-banner {
          background:
            linear-gradient(
              105deg,
              #06378d 0%,
              #0873dc 36%,
              #48a9f5 58%,
              #0754bd 76%,
              #d90024 100%
            );
        }

        .featured-blue-wave {
          position: absolute;
          z-index: -1;
          width: 65%;
          height: 190%;
          top: -45%;
          right: 14%;
          border-radius: 50%;
          border: 40px solid rgba(255,255,255,0.12);
          transform: rotate(-22deg);
        }

        .featured-red-wave {
          position: absolute;
          z-index: -1;
          width: 65%;
          height: 120%;
          bottom: -95%;
          right: 0;
          border-radius: 50%;
          border: 24px solid rgba(217,0,18,0.7);
          transform: rotate(-12deg);
        }

        .featured-light-wave {
          position: absolute;
          z-index: -1;
          width: 46%;
          height: 150%;
          top: -30%;
          right: 26%;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          transform: rotate(-20deg);
        }

        .featured-controller-area {
          position: absolute;
          top: 0;
          right: 0;
          display: flex;
          width: 54%;
          height: 100%;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          pointer-events: none;
        }

        .featured-controller-circle {
          position: absolute;
          width: 190px;
          height: 190px;
          border: 17px solid rgba(255,255,255,0.13);
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
        }

        .featured-controller {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          filter: drop-shadow(0 12px 14px rgba(0,0,0,0.25));
          transform: rotate(-9deg);
        }

        /* Responsive header */
        @media (max-width: 760px) {
          .games-header-layout {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 10px;
          }

          .games-header-brand {
            gap: 8px;
          }

          .games-header-brand > div:last-child {
            gap: 5px;
          }

          .games-header-search {
            grid-column: 1 / -1;
            grid-row: 2;
            width: 100%;
            max-width: none;
            justify-self: stretch;
          }

          .games-header-actions {
            grid-column: 2;
            grid-row: 1;
          }
        }

        /* Responsive featured banner */
        @media (max-width: 767px) {
          .featured-controller-area {
            width: 42%;
            opacity: 0.28;
          }

          .featured-controller svg {
            width: 100px;
            height: 100px;
          }

          .featured-controller-circle {
            width: 125px;
            height: 125px;
            border-width: 12px;
          }

          .featured-game-banner {
            min-height: 195px;
          }
        }

        @media (max-width: 420px) {
          .msr-games-page h1 {
            font-size: 39px;
          }

          .featured-controller-area {
            opacity: 0.18;
          }
        }
      `}</style>
    </div>
  );
}
