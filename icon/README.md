# Ram Cache Cleaner — Icon

The official app mark for **Ram Cache Cleaner**: a translucent RAM-chip capsule sitting on the same liquid-glass gradient used in the app, with a bold `R` and three "clean" indicator lights.

## Files

| File | Size | Use |
|---|---|---|
| `icon.svg` | vector | Source of truth — scale anywhere with no quality loss |
| `icon-1024.png` | 1024×1024 | macOS `.icns` source, app stores, README hero |
| `icon-512.png` | 512×512 | Linux `hicolor/512x512/apps`, README badge |
| `icon-256.png` | 256×256 | Windows `.ico` source, GitHub social card |
| `icon-128.png` | 128×128 | Linux dock, taskbar |
| `icon-64.png` | 64×64 | Tray, favicon |

## Set as desktop icon

### macOS — drag onto the app bundle
1. Open `icon-1024.png`, ⌘A → ⌘C
2. Right-click the `.app` → **Get Info**
3. Click the small icon top-left → ⌘V

Or build a proper `.icns`:
```bash
mkdir RCC.iconset
sips -z 16 16     icon-1024.png --out RCC.iconset/icon_16x16.png
sips -z 32 32     icon-1024.png --out RCC.iconset/icon_16x16@2x.png
sips -z 32 32     icon-1024.png --out RCC.iconset/icon_32x32.png
sips -z 64 64     icon-1024.png --out RCC.iconset/icon_32x32@2x.png
sips -z 128 128   icon-1024.png --out RCC.iconset/icon_128x128.png
sips -z 256 256   icon-1024.png --out RCC.iconset/icon_128x128@2x.png
sips -z 256 256   icon-1024.png --out RCC.iconset/icon_256x256.png
sips -z 512 512   icon-1024.png --out RCC.iconset/icon_256x256@2x.png
sips -z 512 512   icon-1024.png --out RCC.iconset/icon_512x512.png
cp icon-1024.png  RCC.iconset/icon_512x512@2x.png
iconutil -c icns RCC.iconset
```

### Linux — desktop entry
```bash
# 1. Install the icon
mkdir -p ~/.local/share/icons/hicolor/{64x64,128x128,256x256,512x512}/apps
cp icon-64.png   ~/.local/share/icons/hicolor/64x64/apps/ram-cache-cleaner.png
cp icon-128.png  ~/.local/share/icons/hicolor/128x128/apps/ram-cache-cleaner.png
cp icon-256.png  ~/.local/share/icons/hicolor/256x256/apps/ram-cache-cleaner.png
cp icon-512.png  ~/.local/share/icons/hicolor/512x512/apps/ram-cache-cleaner.png
gtk-update-icon-cache ~/.local/share/icons/hicolor/

# 2. Create the .desktop file
cat > ~/.local/share/applications/ram-cache-cleaner.desktop <<'EOF'
[Desktop Entry]
Type=Application
Name=Ram Cache Cleaner
Comment=Free up cached memory — no sudo required
Exec=ram-cache-cleaner
Icon=ram-cache-cleaner
Terminal=false
Categories=Utility;System;
StartupNotify=true
EOF
```

### Windows — `.ico`
Use [ImageMagick](https://imagemagick.org):
```cmd
magick icon-256.png -define icon:auto-resize=256,128,64,48,32,16 icon.ico
```

## Design notes

- **Squircle** path uses iOS/macOS continuous corner curve (16% inset on each axis).
- **Background** is the same `#0a0420 → #1a0a3a → #2a0a4a` gradient as the app's `--bg-0` token.
- **Orbs** are positioned to read at 16×16 — magenta top-left, cyan bottom-right, violet top-right — so the icon stays recognizable in the system tray.
- **Glass capsule** uses the same `rgba(255,255,255,0.32 → 0.10 → 0.18)` recipe as the in-app `.glass` primitive.
- **Three dots** above the R are leftover headroom for a future "active / cleaning / done" tray-icon state.
