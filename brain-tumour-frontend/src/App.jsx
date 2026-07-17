import { useState, createContext, useContext } from "react";
import { dark, light } from "./theme/tokens";
import { useBreakpoint } from "./hooks/useBreakPoint";
import { TopNav }       from "./components/TopNav";
import { Sidebar }      from "./components/Sidebar";
import { BottomTabBar } from "./components/BottomTabBar";
import { HomePage }     from "./pages/HomePage";
import { ScanPage }     from "./pages/ScanPage";
import { AtlasPage }    from "./pages/AtlasPage";
import { HistoryPage }  from "./pages/HistoryPage";
import { AboutPage }    from "./pages/AboutPage";

// single context for theme — consumed via useTheme() in every component
export const ThemeCtx = createContext();
export const useTheme = () => useContext(ThemeCtx);

export default function App() {
  const [isDark, setIsDark]   = useState(true);
  const [page,   setPage]     = useState("home");
  const [history, setHistory] = useState([]);
  const bp = useBreakpoint(); // "mobile" | "tablet" | "desktop"
  const t  = isDark ? dark : light;

  return (
    <ThemeCtx.Provider value={{ isDark, toggle: () => setIsDark(d => !d), t }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { -webkit-font-smoothing: antialiased; scroll-behavior: smooth; }
        body { background: ${t.bg}; color: ${t.text}; font-family: 'DM Sans', sans-serif; transition: background 0.35s, color 0.35s; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 4px; }
      `}</style>

      <div style={{ background: t.bg, minHeight: "100dvh", transition: "background 0.35s" }}>
        {/* desktop → fixed sidebar; mobile/tablet → sticky top nav */}
        {bp === "desktop"
          ? <Sidebar page={page} setPage={setPage} />
          : <TopNav  bp={bp} />
        }

        {page === "home"    && <HomePage    setPage={setPage} bp={bp} />}
        {page === "scan"    && <ScanPage    setPage={setPage} bp={bp} addHistory={e => setHistory(h => [...h, e])} />}
        {page === "atlas"   && <AtlasPage   setPage={setPage} bp={bp} />}
        {page === "history" && <HistoryPage setPage={setPage} bp={bp} history={history} clear={() => setHistory([])} />}
        {page === "about"   && <AboutPage   setPage={setPage} bp={bp} />}

        {/* bottom tab bar — hidden on desktop */}
        <BottomTabBar page={page} setPage={setPage} bp={bp} />
      </div>
    </ThemeCtx.Provider>
  );
}