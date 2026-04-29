/* Cleaner view — hero, big button, modal w/ progress, toggles */
const { useState, useEffect, useRef } = React;

const Cleaner = ({ lastCleaned, setLastCleaned }) => {
  const [deepClean, setDeepClean] = useState(true);
  const [includeSwap, setIncludeSwap] = useState(false);
  const [stage, setStage] = useState("idle"); // idle | confirm | running | done
  const [progress, setProgress] = useState(0);
  const [freed, setFreed] = useState(null);
  const timerRef = useRef(null);

  const formatLast = (d) => d ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " today" : "Never";

  const startClean = () => {
    setStage("running");
    setProgress(0);
    let p = 0;
    timerRef.current = setInterval(() => {
      // ease-out increments
      const inc = Math.max(1.2, (100 - p) * 0.07);
      p = Math.min(100, p + inc);
      setProgress(p);
      if (p >= 100) {
        clearInterval(timerRef.current);
        const amount = (deepClean ? 2.1 : 1.3) + (includeSwap ? 0.7 : 0) + Math.random() * 0.4;
        setFreed(amount.toFixed(2));
        setLastCleaned(new Date());
        setStage("done");
      }
    }, 50);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  return (
    <div className="view view-enter">
      <div className="cleaner-hero glass">
        <div className="eyebrow">One-tap maintenance</div>
        <h2>Free up cached memory in seconds.</h2>
        <p>Ram Cache Cleaner releases inactive page cache, slab, and dentry buffers without disturbing your running apps. Safe, reversible, and instant.</p>
        <button className="btn btn-primary btn-lg" onClick={() => setStage("confirm")}>
          <Icon name="spark" size={16}/> Clean RAM now
        </button>
        <div className="last-clean">
          <Icon name="clock" size={14}/>
          <span>Last cleaned: {formatLast(lastCleaned)}{freed ? ` · freed ${freed} GB` : ""}</span>
        </div>
        <div className="passwordless-badge">
          <span className="dot"/>
          <span><strong>Passwordless</strong> — runs in your user session. No sudo required.</span>
        </div>
      </div>

      <div className="toggles">
        <div className="toggle-row glass">
          <div className="label">
            <span className="t">Deep clean cached memory</span>
            <span className="h">Drops slab and dentry caches in addition to page cache.</span>
          </div>
          <Switch on={deepClean} onChange={setDeepClean}/>
        </div>
        <div className="toggle-row glass">
          <div className="label">
            <span className="t">Include swap cleanup</span>
            <span className="h">Re-pages memory back from swap when possible.</span>
          </div>
          <Switch on={includeSwap} onChange={setIncludeSwap}/>
        </div>
      </div>

      <div className="panel glass">
        <div className="panel-title"><span>What gets cleaned</span></div>
        <div className="memory-numbers" style={{gridTemplateColumns:"repeat(3, 1fr)"}}>
          <div className="cell"><div className="k">Page cache</div><div className="v">~3.2 GB</div></div>
          <div className="cell"><div className="k">Slab</div><div className="v">~620 MB</div></div>
          <div className="cell"><div className="k">Dentry</div><div className="v">~180 MB</div></div>
        </div>
      </div>

      {stage !== "idle" && (
        <div className="modal-backdrop" onClick={(e) => {
          if (e.target.classList.contains("modal-backdrop") && stage !== "running") setStage("idle");
        }}>
          <div className="modal glass">
            {stage === "confirm" && (
              <>
                <h3>Clean RAM cache?</h3>
                <p>This will release approximately <strong>4.0 GB</strong> of cached memory{includeSwap ? " and reclaim swap" : ""}. Active applications will not be affected.</p>
                <p style={{fontSize: 12, color: "var(--fg-2)", display: "flex", alignItems: "center", gap: 6}}>
                  <Icon name="check" size={12}/> No password required — runs in your user session.
                </p>
                <div className="row">
                  <button className="btn btn-ghost" onClick={() => setStage("idle")}>Cancel</button>
                  <button className="btn btn-primary" onClick={startClean}>Clean now</button>
                </div>
              </>
            )}
            {stage === "running" && (
              <>
                <h3>Cleaning…</h3>
                <p>{deepClean ? "Deep clean in progress." : "Releasing page cache."} Hold tight.</p>
                <div className="ring-wrap">
                  <div className="ring" style={{ "--p": progress }}>
                    <span className="pct">{Math.round(progress)}%</span>
                  </div>
                  <div className="ring-status">
                    {progress < 30 && "syncing dirty pages…"}
                    {progress >= 30 && progress < 65 && "dropping page cache…"}
                    {progress >= 65 && progress < 90 && "freeing slab & dentries…"}
                    {progress >= 90 && "finalizing…"}
                  </div>
                </div>
              </>
            )}
            {stage === "done" && (
              <>
                <h3 style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: "linear-gradient(135deg, #6effc4, #6ee7ff)",
                    display: "grid", placeItems: "center", color: "#0a2030"
                  }}><Icon name="check" size={18}/></span>
                  All clean
                </h3>
                <p>Freed <strong>{freed} GB</strong> of cached memory. RAM usage dropped to <strong>34%</strong>.</p>
                <div className="row">
                  <button className="btn btn-primary" onClick={() => setStage("idle")}>Done</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

window.Cleaner = Cleaner;
