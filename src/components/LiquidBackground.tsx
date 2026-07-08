export function LiquidBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="orb orb-a -top-40 -left-32 h-[34rem] w-[34rem] opacity-35"
        style={{ background: "radial-gradient(circle, #3de0c4 0%, transparent 70%)" }}
      />
      <div
        className="orb orb-b top-1/4 -right-40 h-[30rem] w-[30rem] opacity-30"
        style={{ background: "radial-gradient(circle, #ff7a66 0%, transparent 70%)" }}
      />
      <div
        className="orb orb-c bottom-[-12rem] left-1/3 h-[36rem] w-[36rem] opacity-25"
        style={{ background: "radial-gradient(circle, #2e7ce0 0%, transparent 70%)" }}
      />
      {/* faint grain-free vignette so glass edges stay readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(7,10,18,0.65)_100%)]" />
    </div>
  );
}
