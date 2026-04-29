# Ram Cache Cleaner

<p align="center">
  <img src="icon/icon-256.png" width="180" alt="Ram Cache Cleaner icon"/>
</p>

> A liquid-glass desktop utility that frees inactive page cache, slab, and dentry buffers — **without sudo**, **without disturbing running apps**, and **without a single ugly dialog**.

![status](https://img.shields.io/badge/status-prototype-c4a8ff?style=flat-square)
![ui](https://img.shields.io/badge/ui-liquid--glass-6ee7ff?style=flat-square)
![password](https://img.shields.io/badge/sudo-not%20required-6effc4?style=flat-square)
![theme](https://img.shields.io/badge/themes-light%20%2F%20dark%20%2F%20system-ffb86b?style=flat-square)

---

## Table of Contents

1. [Overview](#overview)
2. [Why this exists](#why-this-exists)
3. [Screens](#screens)
4. [Architecture](#architecture)
5. [User flow](#user-flow-flowchart)
6. [State machine — the Cleaner](#state-machine--the-cleaner)
7. [Component tree](#component-tree)
8. [File structure](#file-structure)
9. [Design system](#design-system)
10. [Tweaks panel](#tweaks-panel)
11. [Running locally](#running-locally)
12. [Roadmap](#roadmap)
13. [Credits](#credits)

---

## Overview

**Ram Cache Cleaner** is a high-fidelity HTML/CSS/React prototype of a desktop system utility for releasing cached memory on Linux/macOS-style systems. The prototype demonstrates the full UX of:

- A **Dashboard** with realtime memory stats, a stacked memory bar, and recent-action history
- A **Cleaner** with a single primary action, animated progress ring, and confirmation flow
- A **Scheduler** for hourly / 4-hourly / daily auto-cleans with a "RAM > threshold" gate
- A **Logs** view with live search and a manual/auto filter
- **Settings** for theme, notifications, sound, and the auto-clean threshold
- A **Tweaks** panel that lets you live-tune theme, card tilt, blur intensity, and glass opacity

The visual system is the **macOS Tahoe liquid-glass** language: animated gradient orbs sitting behind frosted, translucent panels with subtle inner highlights and warm grain.

---

## Why this exists

Most "RAM cleaner" utilities ship a 1995 Win32 dialog asking for an admin password the moment you launch them. This prototype reframes the experience around three principles:

| Principle | Implementation |
|---|---|
| **Passwordless by default** | Operates inside the user's session — no sudo prompts, no privilege escalation. The Clean RAM button just works. |
| **Calm, not alarming** | No red banners, no urgent CTAs. The whole UI is a single quiet card on a soft gradient. |
| **Reversible** | Every clean is logged with before/after RAM percentages. Nothing is destroyed — just released. |

---

## Screens

| Screen | Purpose |
|---|---|
| **Dashboard** | At-a-glance: RAM %, cached, swap, uptime + a stacked memory bar + last 5 actions |
| **Cleaner** | The primary action. One button → confirm → animated ring → success summary |
| **Scheduler** | Frequency, time-of-day, and a "trigger only above N% RAM" gate |
| **Logs** | Searchable, filterable history of every clean (manual + auto) |
| **Settings** | General toggles, theme picker (light / dark / system), advanced threshold slider |

---

## Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                         Browser / WebView                      │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Ram Cache Cleaner.html (entry)                          │  │
│  │  ─────────────────────────────                          │  │
│  │  • Loads React 18.3 + ReactDOM + Babel-standalone        │  │
│  │  • Mounts <App/> into #root                              │  │
│  └─────────────────────────────────────────────────────────┘  │
│                            │                                   │
│  ┌────────────────────────▼────────────────────────────────┐  │
│  │  App.jsx — root component                                │  │
│  │  • Owns: active view, theme, tilt, glass tokens          │  │
│  │  • Wires <TweaksPanel/> via host postMessage protocol    │  │
│  └────────────────────────┬────────────────────────────────┘  │
│         ┌─────────────────┼─────────────────┐                 │
│  ┌──────▼──────┐  ┌───────▼─────┐  ┌────────▼────────┐        │
│  │  Shell.jsx  │  │ View files  │  │ tweaks-panel    │        │
│  │  TopBar     │  │ Dashboard   │  │ TweakSection    │        │
│  │  Sidebar    │  │ Cleaner     │  │ TweakSlider     │        │
│  │  Switch     │  │ Scheduler   │  │ TweakRadio      │        │
│  │  Background │  │ Logs        │  │ TweakToggle     │        │
│  │             │  │ Settings    │  │                 │        │
│  └─────────────┘  └─────────────┘  └─────────────────┘        │
│                                                                │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  styles.css — all design tokens & glass primitives       │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

---

## User flow (flowchart)

```mermaid
flowchart TD
    Start([User launches app]) --> Dashboard[Dashboard view]
    Dashboard -->|sees high RAM %| Cleaner[Cleaner view]
    Dashboard -->|sees low RAM %| Done1([Done — nothing to do])

    Cleaner --> ToggleSettings{Adjust toggles?}
    ToggleSettings -->|Deep clean| Cleaner
    ToggleSettings -->|Include swap| Cleaner
    ToggleSettings -->|skip| ClickClean

    Cleaner --> ClickClean[Click 'Clean RAM now']
    ClickClean --> ConfirmModal{Confirm modal}
    ConfirmModal -->|Cancel| Cleaner
    ConfirmModal -->|Clean now| Running[Animated progress ring]

    Running --> Sync[syncing dirty pages]
    Sync --> Drop[dropping page cache]
    Drop --> Slab[freeing slab and dentries]
    Slab --> Final[finalizing]
    Final --> Success[Success — show GB freed]

    Success --> UpdateLog[Append entry to Logs]
    Success --> UpdateDash[Update Dashboard stats]
    UpdateLog --> Done2([Idle])
    UpdateDash --> Done2

    Dashboard -.optional.-> Scheduler[Scheduler view]
    Scheduler --> EnableAuto{Enable auto-clean?}
    EnableAuto -->|Yes| SetFreq[Pick frequency + time + threshold]
    SetFreq --> AutoLoop[Auto-clean fires when RAM > threshold]
    AutoLoop --> UpdateLog
    EnableAuto -->|No| Done3([Manual only])

    Dashboard -.-> Logs[Logs view]
    Logs --> Search[Search and filter history]

    Dashboard -.-> Settings[Settings view]
    Settings --> Theme[Theme: light / dark / system]
    Settings --> Threshold[Auto-clean threshold slider]
    Settings --> Notifs[Notification preferences]
```

---

## State machine — the Cleaner

The Cleaner view is the only stateful flow in the app. It moves through four states:

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> confirm: click 'Clean RAM now'
    confirm --> idle: click Cancel
    confirm --> running: click 'Clean now'
    running --> done: progress reaches 100%
    done --> idle: click Done
    note right of running
        Progress ring eases from 0 to 100.
        Status label updates at
        30% / 65% / 90% milestones.
    end note
    note right of done
        Persists last-cleaned timestamp
        and freed-amount to App state.
    end note
```

---

## Component tree

```
<App>
├── <BackgroundStage>           ← animated gradient orbs (fixed, z-index 0)
├── <div class="app">           ← grid: topbar / sidebar / content
│   ├── <TopBar>                ← traffic lights + app name + clock
│   ├── <Sidebar>               ← 5 nav items + brand mark + status pulse
│   └── <div class="content">
│       └── <div class="tilt-card glass">   ← optional 3D tilt
│           ├── <Dashboard>     ← stat cards + memory bar + recent actions
│           ├── <Cleaner>       ← hero + button + toggles + modal
│           ├── <Scheduler>     ← frequency + time + threshold trigger
│           ├── <Logs>          ← search + filter + table
│           └── <Settings>      ← general / appearance / advanced
└── <TweaksPanel>               ← live theme + tilt + glass controls
```

---

## File structure

```
Ram Cache Cleaner/
├── Ram Cache Cleaner.html      ← entry point — loads React + all JSX files
├── styles.css                  ← design tokens, glass primitives, animations
├── App.jsx                     ← root component, state, theme wiring
├── Shell.jsx                   ← TopBar, Sidebar, Switch, BackgroundStage
├── Icons.jsx                   ← inline SVG icon set (lucide-style)
├── Dashboard.jsx               ← Dashboard view
├── Cleaner.jsx                 ← Cleaner view + confirm/progress/success modal
├── Scheduler.jsx               ← Scheduler view
├── Logs.jsx                    ← Logs view (search + filter)
├── Settings.jsx                ← Settings view
├── tweaks-panel.jsx            ← starter Tweaks panel (host protocol)
└── README.md                   ← you are here
```

---

## Design system

### Color tokens

The app uses **CSS custom properties** that swap automatically when `data-theme` flips between `dark` and `light`.

| Token | Dark | Light | Purpose |
|---|---|---|---|
| `--bg-0` | `#0a0420` | `#f4eefb` | Base canvas |
| `--orb-a` | `#ff3d8b` | `#ff7eb6` | Magenta orb |
| `--orb-b` | `#3dd6ff` | `#6ec5ff` | Cyan orb |
| `--orb-c` | `#b03dff` | `#c79dff` | Violet orb |
| `--orb-d` | `#ffb03d` | `#ffd28a` | Amber orb |
| `--glass-bg` | `rgba(255,255,255,0.06)` | `rgba(255,255,255,0.55)` | Glass panel fill |
| `--glass-border` | `rgba(255,255,255,0.16)` | `rgba(255,255,255,0.85)` | Hairline edge |
| `--accent` | `#c4a8ff` | `#6d3fdb` | Primary accent (violet) |
| `--accent-2` | `#6ee7ff` | `#1f8fbd` | Secondary accent (cyan) |
| `--accent-good` | `#6effc4` | — | Success / freed memory |
| `--accent-warn` | `#ffb86b` | — | Caution copy |
| `--accent-bad` | `#ff6b9a` | — | High-usage indicator |

### Glass recipe

Every frosted surface in the app uses this primitive:

```css
.glass {
  background: var(--glass-bg);
  backdrop-filter: blur(30px) saturate(180%);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow: 0 20px 60px -10px rgba(0,0,0,0.55),
              inset 0 0 0 1px rgba(255,255,255,0.04);
}
.glass::before {
  /* top inner highlight, the one that sells "real glass" */
  background: linear-gradient(180deg,
    rgba(255,255,255,0.18) 0%,
    rgba(255,255,255,0)    30%);
  mix-blend-mode: overlay;
}
```

### Type scale

| Token | Size / Weight | Used for |
|---|---|---|
| Display | 28–32 px / 700 / -0.025em | View titles, hero headings |
| Stat value | 28 px / 700 / -0.03em | Big numbers on Dashboard |
| Body | 13–14 px / 500 | Paragraphs, list items |
| Eyebrow | 11 px / 600 / 0.12em / UPPERCASE | Section labels |
| Mono | tabular-nums | Every number in the UI (no jitter) |

### Motion

| Token | Duration | Easing | Used for |
|---|---|---|---|
| `--duration-fast` | 140 ms | — | Hover, press, switch |
| `--duration-mid` | 280 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | View fade-in, modal pop |
| `--duration-slow` | 520 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Tilt change, theme swap |
| Background orbs | 22–30 s | `ease-in-out` infinite alternate | Idle motion |
| Progress ring | ~50 ms tick | ease-out increments | Clean simulation |

---

## Tweaks panel

Toggle the **Tweaks** button in the toolbar to expose a live-editing panel:

| Section | Control | Range | Default |
|---|---|---|---|
| Appearance | Theme | dark / light / system | dark |
| Appearance | Animated background orbs | on / off | on |
| Glass | Card tilt | 0–18° | 0° |
| Glass | Blur intensity | 0–60 px | 30 px |
| Glass | Glass opacity | 0.02–0.20 | 0.06 |

All values are persisted via the host's `__edit_mode_set_keys` protocol — refresh-safe.

---

## Running locally

This is a static prototype — no build step.

```bash
# from the project root
python3 -m http.server 8080
# then open
open http://localhost:8080/Ram%20Cache%20Cleaner.html
```

Or just open `Ram Cache Cleaner.html` directly in a Chromium-based browser. (Firefox renders backdrop-filter blur partially, so glass will look a bit flatter there.)

---

## Roadmap

- [x] **Launch at login** — autostart via XDG `.desktop` (Linux), `LaunchAgent` (macOS), or `HKCU\...\Run` (Windows)
- [x] **Run in background** — headless daemon keeps monitoring when no window is open
- [x] **Close to tray** — closing the window hides it; the daemon stays alive
- [ ] Wire up to a real shell command (`echo 3 > /proc/sys/vm/drop_caches` via a helper service or polkit rule, no interactive sudo)
- [ ] Sparkline graph for RAM % over the last hour on Dashboard
- [ ] Calendar heatmap of cleans on Scheduler
- [ ] Export Logs as CSV
- [ ] System-tray quick-clean shortcut
- [ ] Keyboard shortcut for "Clean now" (⌘⇧C)

---

## Credits

- **Visual language**: macOS Tahoe liquid-glass (frosted panels, gradient orbs, soft grain)
- **Icons**: lucide-style stroked SVG, hand-rolled
- **Typography**: SF Pro Display / SF Pro Text, with system-ui fallback
- **No sudo password ever**: by design

---

<sub>Built as a high-fidelity HTML/React prototype. Not affiliated with Apple. macOS and the Tahoe design language are trademarks of their respective owners.</sub>
