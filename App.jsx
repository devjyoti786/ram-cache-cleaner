/* Main App — composes shell + views, owns global state, wires Tweaks */
const { useState: useStateA, useEffect: useEffectA, useMemo: useMemoA } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "tilt": 0,
  "glassBlur": 30,
  "glassTint": 0.06,
  "showOrbs": true
}/*EDITMODE-END*/;

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [active, setActive] = useStateA("dashboard");
  const [lastCleaned, setLastCleaned] = useStateA(null);
  const [now, setNow] = useStateA(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [threshold, setThreshold] = useStateA(75);
  const [viewKey, setViewKey] = useStateA(0);

  // Resolve "system" theme
  const effectiveTheme = useMemoA(() => {
    if (tweaks.theme === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return tweaks.theme;
  }, [tweaks.theme]);

  useEffectA(() => {
    document.body.dataset.theme = effectiveTheme;
  }, [effectiveTheme]);

  useEffectA(() => {
    document.documentElement.style.setProperty("--tilt", tweaks.tilt + "deg");
    document.documentElement.style.setProperty("--glass-blur", tweaks.glassBlur + "px");
    const t = +tweaks.glassTint;
    if (effectiveTheme === "dark") {
      document.documentElement.style.setProperty("--glass-bg",    `rgba(255,255,255,${t})`);
      document.documentElement.style.setProperty("--glass-bg-hi", `rgba(255,255,255,${Math.min(0.6, t + 0.04)})`);
      document.documentElement.style.setProperty("--glass-bg-lo", `rgba(255,255,255,${Math.max(0.015, t - 0.025)})`);
    } else {
      const lt = 0.45 + t * 2;
      document.documentElement.style.setProperty("--glass-bg",    `rgba(255,255,255,${Math.min(0.85, lt)})`);
      document.documentElement.style.setProperty("--glass-bg-hi", `rgba(255,255,255,${Math.min(0.95, lt + 0.18)})`);
      document.documentElement.style.setProperty("--glass-bg-lo", `rgba(255,255,255,${Math.max(0.30, lt - 0.10)})`);
    }
  }, [tweaks.tilt, tweaks.glassBlur, tweaks.glassTint, effectiveTheme]);

  useEffectA(() => {
    const t = setInterval(() => {
      setNow(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 30_000);
    return () => clearInterval(t);
  }, []);

  // re-trigger view fade-in when active changes (key change replays CSS animation)
  useEffectA(() => { setViewKey(k => k + 1); }, [active]);

  return (
    <>
      {tweaks.showOrbs && <BackgroundStage/>}
      {!tweaks.showOrbs && <div className="bg-stage"/>}
      <div className="app">
        <TopBar now={now}/>
        <Sidebar active={active} onChange={setActive}/>
        <div className="content" data-screen-label={`0${NAV.findIndex(n=>n.id===active)+1} ${active}`}>
          <div className="tilt-card glass" key={viewKey}>
            {active === "dashboard" && <Dashboard/>}
            {active === "cleaner"   && <Cleaner lastCleaned={lastCleaned} setLastCleaned={setLastCleaned}/>}
            {active === "scheduler" && <Scheduler/>}
            {active === "logs"      && <Logs/>}
            {active === "settings"  && <Settings theme={tweaks.theme} setTheme={(t)=>setTweak("theme",t)} threshold={threshold} setThreshold={setThreshold}/>}
          </div>
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Appearance">
          <TweakRadio label="Theme" value={tweaks.theme} onChange={(v)=>setTweak("theme",v)}
            options={[{value:"dark",label:"Dark"},{value:"light",label:"Light"},{value:"system",label:"System"}]}/>
          <TweakToggle label="Animated background orbs" value={tweaks.showOrbs} onChange={(v)=>setTweak("showOrbs",v)}/>
        </TweakSection>
        <TweakSection title="Glass">
          <TweakSlider label="Card tilt" value={tweaks.tilt} min={0} max={18} step={1} unit="°" onChange={(v)=>setTweak("tilt",v)}/>
          <TweakSlider label="Blur intensity" value={tweaks.glassBlur} min={0} max={60} step={1} unit="px" onChange={(v)=>setTweak("glassBlur",v)}/>
          <TweakSlider label="Glass opacity" value={tweaks.glassTint} min={0.02} max={0.20} step={0.01} onChange={(v)=>setTweak("glassTint",v)}/>
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
