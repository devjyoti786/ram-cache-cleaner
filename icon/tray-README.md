# Tray icons

Monochrome RAM-chip glyph designed to be legible in a 16–22 px tray slot, with three runtime states plus a colored variant for accent docks.

## States

| State | When to show | Accent color |
|---|---|---|
| `idle` | Daemon running, nothing happening | white |
| `cleaning` | A clean is in progress | cyan `#6ee7ff` |
| `done` | Just finished a clean (revert to idle after ~2s) | mint `#6effc4` |
| `color` | Optional colored variant for accent-tinted docks | mint on violet wash |

## Files

| File | Purpose |
|---|---|
| `tray-{state}.svg` | vector source |
| `tray-{state}-16.png` | Windows tray, GTK 16px |
| `tray-{state}-22.png` | KDE / GNOME standard tray |
| `tray-{state}-32.png` | Windows large tray |
| `tray-{state}-44.png` | @2x for 22px slot |
| `tray-{state}-64.png` | @2x for 32px slot |
| `tray-Template.png` | macOS `NSImage` Template — auto-tinted by the system |
| `tray-Template@2x.png` | Retina version of the Template |

## macOS notes

macOS will automatically invert and tint anything named `…Template.png` to match the menu bar. Always pass the Template variant to `NSStatusItem.button.image`; never the colored one.

```swift
let img = NSImage(named: "tray-Template")!
img.isTemplate = true   // critical
statusItem.button?.image = img
```

## Linux notes

For best results across themes, hint the icon name (not a path) to the StatusNotifierItem spec so it picks up the user's theme:

```python
indicator.set_icon_full("ram-cache-cleaner-tray", "Ram Cache Cleaner")
```

…and install the PNGs as:
```
~/.local/share/icons/hicolor/22x22/status/ram-cache-cleaner-tray.png
~/.local/share/icons/hicolor/22x22/status/ram-cache-cleaner-tray-cleaning.png
~/.local/share/icons/hicolor/22x22/status/ram-cache-cleaner-tray-done.png
```

## Windows notes

Use `tray-idle-16.png` for the standard tray slot. For high-DPI, Windows pulls from `tray-idle-32.png` automatically when you embed both into an `.ico`:

```cmd
magick tray-idle-16.png tray-idle-32.png tray-idle-64.png tray.ico
```
