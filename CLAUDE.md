# Daily Inspiration — Chrome Extension

Personalized new tab Chrome extension for a die-hard FC Barcelona / Messi fan.
Every new tab shows a punchy inspirational quote over a real Camp Nou or Messi photo.

## Project Structure

```
inspirational-quotes-extension/
├── manifest.json      # MV3 config — permissions, host_permissions, newtab override
├── newtab.html        # Full-screen new tab page
├── newtab.css         # Barça-themed styling (blaugrana colors, glassmorphism)
├── newtab.js          # Background image loader + quote rendering + refresh logic
├── quotes.js          # Quote bank + getRandomQuote() — no repeats back-to-back
└── icons/             # Extension icons (16, 48, 128px PNGs)
```

## Key Technical Decisions

### Background images — Wikipedia API + blob URLs
Chrome MV3 blocks external URLs in `background-image` via CSP.
Fix: fetch the image via `fetch()` → convert to blob → `URL.createObjectURL()`.
The Wikipedia API (`/w/api.php?prop=pageimages`) is queried live to get the main
photo for topics like Camp_Nou, Lionel_Messi, FC_Barcelona, etc.
This means images are always current and no hardcoded URLs break over time.

### Permissions
- `topSites` — reserved for potential shortcuts feature (not currently rendered)
- `host_permissions` — `en.wikipedia.org` and `upload.wikimedia.org` required for
  the Wikipedia API call and the subsequent image blob fetch

### No repeats
Both quotes and background topics track the last-shown index in `sessionStorage`
and re-roll if they'd repeat.

## Theming

FC Barcelona brand colors used throughout:
- Blue: `#004D98`
- Garnet red: `#A50044`
- These appear in the quote-mark gradient, author underline, button hover glow,
  and the CSS fallback gradients

Fonts: Playfair Display (quotes, serif, bold) + Inter (UI, sans-serif)
Both loaded from Google Fonts — `fonts.googleapis.com` and `fonts.gstatic.com`
are in `host_permissions`.

## Fallback Behavior

If the Wikipedia API or image fetch fails (e.g. offline):
- Applies one of four Barça-colored CSS gradients instead
- Quote still displays normally — it has no network dependency

## Loading Extension in Chrome

1. `chrome://extensions` → enable Developer mode
2. Click "Load unpacked" → select this folder
3. To update after code changes: click the reload icon on the extension card

## GitHub

https://github.com/ruturajkulkarni/inspirational-quotes-extension
