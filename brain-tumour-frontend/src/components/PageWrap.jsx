// handles layout offset + padding for all 3 breakpoints
// desktop: pushed right by 220px sidebar, max-width 920px
// tablet:  centered, max-width 680px
// mobile:  full width, 16px horizontal padding
export function PageWrap({ children, bp }) {
  const pb   = bp === "desktop" ? 48 : 88;   // desktop: no tab bar; mobile/tablet: leave room
  const pt   = bp === "desktop" ? 32 : 12;
  const px   = bp === "desktop" ? 48 : bp === "tablet" ? 28 : 16;
  const max  = bp === "desktop" ? 920 : bp === "tablet" ? 680 : "100%";
  const ml   = bp === "desktop" ? 220 : 0;   // clear the fixed sidebar

  return (
    <div style={{ marginLeft: ml, display: "flex", justifyContent: "center", minHeight: "100dvh" }}>
      <div style={{ width: "100%", maxWidth: max, padding: `${pt}px ${px}px ${pb}px` }}>
        {children}
      </div>
    </div>
  );
}