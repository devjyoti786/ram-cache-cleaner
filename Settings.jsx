/* Settings view */
const Settings = ({ theme, setTheme, threshold, setThreshold }) => {
  const [autostart, setAutostart] = React.useState(true);
  const [runBackground, setRunBackground] = React.useState(true);
  const [closeToTray, setCloseToTray] = React.useState(true);
  const [startMin, setStartMin] = React.useState(true);
  const [notifs, setNotifs] = React.useState(true);
  const [sound, setSound] = React.useState(false);

  return (
    <div className="view view-enter">
      <div className="view-header">
        <div>
          <div className="eyebrow">Preferences</div>
          <h1 className="view-title">Settings</h1>
          <p className="view-subtitle">Tune behavior, appearance, and advanced thresholds.</p>
        </div>
      </div>

      <div className="settings-stack">
        <div className="settings-group glass">
          <h3>Startup &amp; Background</h3>
          <div className="setting-row">
            <div className="label">
              <span className="t">Launch at login</span>
              <span className="h">Auto-start Ram Cache Cleaner when you sign in.</span>
            </div>
            <div className="control"><Switch on={autostart} onChange={setAutostart}/></div>
          </div>
          <div className="setting-row">
            <div className="label">
              <span className="t">Run in background</span>
              <span className="h">Keep monitoring memory even when no window is open.</span>
            </div>
            <div className="control"><Switch on={runBackground} onChange={setRunBackground}/></div>
          </div>
          <div className="setting-row">
            <div className="label">
              <span className="t">Close to tray instead of quitting</span>
              <span className="h">The X button hides the window but keeps the daemon alive.</span>
            </div>
            <div className="control"><Switch on={closeToTray} onChange={setCloseToTray}/></div>
          </div>
          <div className="setting-row">
            <div className="label">
              <span className="t">Start minimized</span>
              <span className="h">Boot straight to the tray — no flash of window.</span>
            </div>
            <div className="control"><Switch on={startMin} onChange={setStartMin}/></div>
          </div>
        </div>

        <div className="settings-group glass">
          <h3>Notifications</h3>
          <div className="setting-row">
            <div className="label">
              <span className="t">Show notifications after clean</span>
              <span className="h">A subtle banner reports how much was freed.</span>
            </div>
            <div className="control"><Switch on={notifs} onChange={setNotifs}/></div>
          </div>
          <div className="setting-row">
            <div className="label">
              <span className="t">Play sound on completion</span>
              <span className="h">Disabled by default. Off for focus mode.</span>
            </div>
            <div className="control"><Switch on={sound} onChange={setSound}/></div>
          </div>
        </div>

        <div className="settings-group glass">
          <h3>Appearance</h3>
          <div className="setting-row">
            <div className="label">
              <span className="t">Theme</span>
              <span className="h">Glass tints and contrast adapt automatically.</span>
            </div>
            <div className="control">
              <div className="theme-pills">
                {["light","dark","system"].map(t => (
                  <button key={t} className={theme === t ? "active" : ""} onClick={() => setTheme(t)}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="settings-group glass">
          <h3>Advanced</h3>
          <div className="setting-row">
            <div className="label">
              <span className="t">Auto-clean RAM threshold</span>
              <span className="h">Auto-clean only triggers above this percentage.</span>
            </div>
            <div className="control">
              <div className="slider-wrap">
                <input type="range" className="slider" min="40" max="95" step="1" value={threshold} onChange={e => setThreshold(+e.target.value)}/>
                <span className="slider-val">{threshold}%</span>
              </div>
            </div>
          </div>
          <div className="warn">
            <Icon name="warn" size={14}/>
            <span>Setting this below 50% may interrupt active workloads.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

window.Settings = Settings;
