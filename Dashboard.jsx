/* Dashboard view — stat cards, memory overview, recent actions */
const dashStats = [
  { label: "RAM Usage",     value: 68,    unit: "%",  bar: 68, delta: "+4% last hr",  deltaClass: "up" },
  { label: "Cached Memory", value: 4.2,   unit: "GB", bar: 32, delta: "of 12.8 GB",   deltaClass: "" },
  { label: "Swap Usage",    value: 1.1,   unit: "GB", bar: 14, delta: "of 8 GB",      deltaClass: "" },
  { label: "Uptime",        value: "3d 14h", unit: "", bar: null, delta: "since boot", deltaClass: "" },
];

const recentActions = [
  { time: "14:02 today",    desc: "Manual cache flush",     freed: "1.84 GB" },
  { time: "12:00 today",    desc: "Scheduled auto-clean",   freed: "920 MB" },
  { time: "08:00 today",    desc: "Scheduled auto-clean",   freed: "1.12 GB" },
  { time: "22:14 yesterday",desc: "Deep clean (manual)",    freed: "2.40 GB" },
  { time: "16:00 yesterday",desc: "Scheduled auto-clean",   freed: "780 MB" },
];

const StatCard = ({ s }) => (
  <div className="stat-card glass">
    <div className="label">{s.label}</div>
    <div className="value">{s.value}<small>{s.unit}</small></div>
    {s.bar !== null ? <div className="usage-bar"><span style={{ width: s.bar + "%" }}/></div> : <div style={{height:6}}/>}
    <div className={"delta " + (s.deltaClass || "")}>{s.delta}</div>
  </div>
);

const Dashboard = () => {
  // Memory overview segments (GB) — total 16 GB
  const used = 8.2, cached = 4.2, buffers = 1.1, free = 16 - used - cached - buffers;
  const total = 16;
  const pct = (n) => (n / total) * 100;

  return (
    <div className="view view-enter">
      <div className="view-header">
        <div>
          <div className="eyebrow">Overview</div>
          <h1 className="view-title">Dashboard</h1>
          <p className="view-subtitle">Realtime memory health · 16 GB total · sampling every 2s</p>
        </div>
        <button className="btn"><Icon name="spark" size={14}/> Refresh</button>
      </div>

      <div className="stat-grid">
        {dashStats.map(s => <StatCard key={s.label} s={s}/>)}
      </div>

      <div className="panel glass">
        <div className="panel-title">
          <span>Memory Overview</span>
          <span className="legend">
            <span><span className="swatch" style={{background:"#ff6b9a"}}/>Used</span>
            <span><span className="swatch" style={{background:"#c4a8ff"}}/>Cached</span>
            <span><span className="swatch" style={{background:"#6ee7ff"}}/>Buffers</span>
            <span><span className="swatch" style={{background:"rgba(255,255,255,0.3)"}}/>Free</span>
          </span>
        </div>
        <div className="memory-bar">
          <div className="seg used"    style={{ flex: pct(used)    }}/>
          <div className="seg cached"  style={{ flex: pct(cached)  }}/>
          <div className="seg buffers" style={{ flex: pct(buffers) }}/>
          <div className="seg free"    style={{ flex: pct(free)    }}/>
        </div>
        <div className="memory-numbers">
          <div className="cell"><div className="k">Used</div><div className="v">{used.toFixed(1)} GB</div></div>
          <div className="cell"><div className="k">Cached</div><div className="v">{cached.toFixed(1)} GB</div></div>
          <div className="cell"><div className="k">Buffers</div><div className="v">{buffers.toFixed(1)} GB</div></div>
          <div className="cell"><div className="k">Free</div><div className="v">{free.toFixed(1)} GB</div></div>
        </div>
      </div>

      <div className="panel glass">
        <div className="panel-title">
          <span>Recent Actions</span>
          <span className="eyebrow" style={{fontSize:10}}>Last 24h</span>
        </div>
        <div className="actions-list">
          {recentActions.map((a, i) => (
            <div className="action-pill" key={i}>
              <span className="time">{a.time}</span>
              <span className="icon-dot"/>
              <span className="desc">{a.desc}</span>
              <span className="freed">+{a.freed} freed</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.Dashboard = Dashboard;
