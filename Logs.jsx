/* Logs view — searchable, filterable list */
const LOG_DATA = [
  { time: "14:02 · Apr 29", action: "manual", desc: "Manual clean (deep)",       before: "78%", after: "34%", freed: "4.42 GB" },
  { time: "12:00 · Apr 29", action: "auto",   desc: "Scheduled hourly clean",    before: "71%", after: "48%", freed: "920 MB" },
  { time: "11:00 · Apr 29", action: "auto",   desc: "Scheduled hourly clean",    before: "69%", after: "52%", freed: "780 MB" },
  { time: "10:00 · Apr 29", action: "auto",   desc: "Scheduled hourly clean",    before: "74%", after: "46%", freed: "1.10 GB" },
  { time: "08:14 · Apr 29", action: "manual", desc: "Manual clean",              before: "82%", after: "39%", freed: "3.84 GB" },
  { time: "22:14 · Apr 28", action: "manual", desc: "Manual clean (deep+swap)",  before: "88%", after: "31%", freed: "5.10 GB" },
  { time: "20:00 · Apr 28", action: "auto",   desc: "Scheduled clean",           before: "76%", after: "44%", freed: "1.32 GB" },
  { time: "16:00 · Apr 28", action: "auto",   desc: "Scheduled clean",           before: "72%", after: "49%", freed: "780 MB" },
  { time: "12:00 · Apr 28", action: "auto",   desc: "Scheduled clean",           before: "68%", after: "47%", freed: "880 MB" },
  { time: "09:30 · Apr 28", action: "manual", desc: "Manual clean",              before: "84%", after: "38%", freed: "4.10 GB" },
  { time: "23:00 · Apr 27", action: "auto",   desc: "Scheduled nightly clean",   before: "81%", after: "42%", freed: "3.22 GB" },
  { time: "18:00 · Apr 27", action: "auto",   desc: "Scheduled clean",           before: "70%", after: "48%", freed: "920 MB" },
];

const Logs = () => {
  const [q, setQ] = React.useState("");
  const [filter, setFilter] = React.useState("all");

  const rows = LOG_DATA.filter(r => {
    if (filter !== "all" && r.action !== filter) return false;
    if (q && !r.desc.toLowerCase().includes(q.toLowerCase()) && !r.time.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="view view-enter">
      <div className="view-header">
        <div>
          <div className="eyebrow">History</div>
          <h1 className="view-title">Logs</h1>
          <p className="view-subtitle">{rows.length} of {LOG_DATA.length} entries</p>
        </div>
      </div>

      <div className="logs-toolbar">
        <div className="search-wrap">
          <Icon name="search"/>
          <input className="input" placeholder="Search logs…" value={q} onChange={e => setQ(e.target.value)}/>
        </div>
        <select className="select" value={filter} onChange={e => setFilter(e.target.value)} style={{minWidth:160}}>
          <option value="all">All actions</option>
          <option value="manual">Manual clean</option>
          <option value="auto">Auto-clean</option>
        </select>
      </div>

      <div className="logs-table glass">
        <div className="logs-head">
          <span>Timestamp</span>
          <span>Action</span>
          <span style={{textAlign:"right"}}>Before</span>
          <span style={{textAlign:"right"}}>After</span>
          <span style={{textAlign:"right"}}>Freed</span>
        </div>
        <div className="logs-list">
          {rows.length === 0 && <div className="empty">No log entries match your filter.</div>}
          {rows.map((r, i) => (
            <div className="logs-row" key={i}>
              <span className="time">{r.time}</span>
              <span><span className={"badge " + r.action}>{r.action === "manual" ? "Manual" : "Auto"}</span> <span style={{marginLeft:8, color:"var(--fg-1)"}}>{r.desc}</span></span>
              <span className="ram">{r.before}</span>
              <span className="ram">{r.after}</span>
              <span className="freed">{r.freed}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.Logs = Logs;
