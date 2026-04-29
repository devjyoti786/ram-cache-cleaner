/* Scheduler view */
const { useMemo: useMemoSch } = React;

const Scheduler = () => {
  const [enabled, setEnabled] = React.useState(true);
  const [frequency, setFrequency] = React.useState("hour");
  const [hour, setHour] = React.useState("14");
  const [minute, setMinute] = React.useState("00");
  const [trigger, setTrigger] = React.useState(true);

  const nextLabel = useMemoSch(() => {
    if (!enabled) return "Auto-clean is paused";
    if (frequency === "30min") return "Next clean: in about 22 minutes";
    if (frequency === "hour")  return "Next clean: in about 47 minutes";
    if (frequency === "4hour") return "Next clean: today at 16:00";
    if (frequency === "daily") return `Next clean: today at ${hour}:${minute}`;
    return "—";
  }, [enabled, frequency, hour, minute]);

  const hours = Array.from({length:24}, (_,i) => String(i).padStart(2,"0"));
  const minutes = ["00","15","30","45"];

  return (
    <div className="view view-enter">
      <div className="view-header">
        <div>
          <div className="eyebrow">Automation</div>
          <h1 className="view-title">Auto-clean Scheduler</h1>
          <p className="view-subtitle">Set it once. We'll keep your memory tidy in the background.</p>
        </div>
      </div>

      <div className="panel glass">
        <div className="setting-row" style={{borderTop:"none"}}>
          <div className="label">
            <span className="t">Enable auto clean</span>
            <span className="h">Run cache flush automatically on a schedule.</span>
          </div>
          <div className="control"><Switch on={enabled} onChange={setEnabled}/></div>
        </div>

        <div className="form-grid" style={{marginTop:8, opacity: enabled ? 1 : 0.5, transition: "opacity 280ms"}}>
          <div className="field">
            <label>Frequency</label>
            <select className="select" value={frequency} onChange={e => setFrequency(e.target.value)} disabled={!enabled}>
              <option value="30min">Every 30 minutes</option>
              <option value="hour">Every hour</option>
              <option value="4hour">Every 4 hours</option>
              <option value="daily">Daily</option>
            </select>
          </div>
          <div className="field">
            <label>Time of day {frequency !== "daily" && <span style={{opacity:0.5}}>(daily only)</span>}</label>
            <div style={{display:"flex", gap: 6}}>
              <select className="select" value={hour} onChange={e => setHour(e.target.value)} disabled={!enabled || frequency !== "daily"} style={{flex:1}}>
                {hours.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
              <select className="select" value={minute} onChange={e => setMinute(e.target.value)} disabled={!enabled || frequency !== "daily"} style={{flex:1}}>
                {minutes.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <div className="field" style={{gridColumn:"1 / -1"}}>
            <label>Trigger condition</label>
            <div className="setting-row" style={{padding:"6px 0", borderTop:"none"}}>
              <div className="label">
                <span className="t">Only clean when RAM &gt; 70%</span>
                <span className="h">Skip cleans when memory is already healthy.</span>
              </div>
              <div className="control"><Switch on={trigger} onChange={setTrigger}/></div>
            </div>
          </div>
        </div>
      </div>

      <div className="next-clean">
        <div className="icon"><Icon name="clock" size={18} style={{color: "#1b0a3a"}}/></div>
        <div className="text">
          <div className="k">Status</div>
          <div className="v">{nextLabel}</div>
        </div>
      </div>
    </div>
  );
};

window.Scheduler = Scheduler;
