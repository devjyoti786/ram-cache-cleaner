/* Background stage — animated gradient orbs that show through the glass */
const BackgroundStage = () => (
  <div className="bg-stage" aria-hidden="true">
    <div className="orb a"/>
    <div className="orb b"/>
    <div className="orb c"/>
    <div className="orb d"/>
  </div>
);

/* Top bar with traffic lights */
const TopBar = ({ now }) => (
  <div className="topbar glass">
    <div className="traffic">
      <span className="dot close" title="Close"/>
      <span className="dot min" title="Minimize"/>
      <span className="dot max" title="Maximize"/>
    </div>
    <div className="app-name">Ram Cache Cleaner</div>
    <div className="topbar-meta">
      <span>v 2.4.1</span>
      <span>{now}</span>
    </div>
  </div>
);

/* Sidebar */
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "cleaner",   label: "Cleaner",   icon: "cleaner"   },
  { id: "scheduler", label: "Scheduler", icon: "scheduler" },
  { id: "logs",      label: "Logs",      icon: "logs"      },
  { id: "settings",  label: "Settings",  icon: "settings"  },
];

const Sidebar = ({ active, onChange }) => (
  <div className="sidebar glass">
    <div className="sidebar-brand">
      <div className="mark">R</div>
      <div className="name">
        Ram Cleaner
        <small>SYSTEM UTILITY</small>
      </div>
    </div>
    {NAV.map(item => (
      <div
        key={item.id}
        className={"nav-item" + (active === item.id ? " active" : "")}
        onClick={() => onChange(item.id)}
      >
        <Icon name={item.icon} />
        <span>{item.label}</span>
      </div>
    ))}
    <div className="sidebar-spacer"/>
    <div className="sidebar-foot">
      <span className="pulse"/>
      <span>Background daemon · running</span>
    </div>
  </div>
);

/* Reusable Switch */
const Switch = ({ on, onChange }) => (
  <div className={"switch" + (on ? " on" : "")} onClick={() => onChange(!on)} role="switch" aria-checked={on}/>
);

window.BackgroundStage = BackgroundStage;
window.TopBar = TopBar;
window.Sidebar = Sidebar;
window.Switch = Switch;
window.NAV = NAV;
