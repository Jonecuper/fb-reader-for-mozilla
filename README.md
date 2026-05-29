# FB2 Night Reader

Firefox extension for reading FictionBook (.fb2) e-books with dark mode and customizable themes.

Inspired by [tymofij/fb2reader](https://github.com/tymofij/fb2reader).

[Русская версия](README.ru.md)

---

### Why this exists

I love reading. Books have always been my escape — a quiet rebellion against glowing screens and cluttered interfaces. But the FB2 format kept finding me: in archives, on forums, tucked inside ZIP files from friends. And every time, I faced the same dilemma: install yet another dedicated reader, learn its quirks, accept its design choices.

I wanted none of that. I wanted to read *where I already was* — in my browser. Firefox had already become my window to the world, and I wanted it to be my library too.

The existing FB2 extension did the job. Barely. It rendered the book, but it rendered it *bright*. My eyes — tired from long nights and endless pages — begged for darkness. A dark theme wasn't a luxury; it was survival.

I searched. I tweaked. I hacked together userstyles. Nothing felt right. The settings were scattered, the colors were fixed, and every change required a degree in CSS archaeology.

So I sat down one evening and thought: *if I'm going to hurt my eyes, at least let it be on my own terms.* 

This project was born from that moment — a reader built by someone who just wanted to read comfortably, in a familiar place, with colors that don't scream at 2 AM.

---

## Features

- Full FB2 format support: images, footnotes, table of contents, tables, poems, citations
- **Four theme presets**: Light, Dark, Sepia, Slate + fully custom mode
- **Customizable settings** via toolbar popup:
  - Background / text / link colors (clickable color palette + hex input)
  - Font family (Georgia, Times, Arial, Verdana, Courier, System UI, or custom)
  - Font size, line height, text alignment, paragraph indent
  - Page width, margins, paragraph spacing
- **Language toggle** RU / EN in popup header
- Settings persist between sessions via `browser.storage.local`
- **Live preview** — changes apply instantly to the open book (no page reload needed)
- Supports online `.fb2` and `.fb2.zip` files
- Supports local `file://` FB2 files
- ZIP support via JSZip

## Installation

### Temporary (development)

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select `src/manifest.json`

### Permanent (personal use)

1. Create an account on [addons.mozilla.org](https://addons.mozilla.org)
2. Submit the extension as **unlisted** (visible only by direct link)
3. Install from the private link

## Usage

1. Open any `.fb2` file in Firefox (online or local)
2. Click the **FB2** toolbar icon to open settings
3. Choose a theme or customize individual parameters
4. Changes apply immediately

## Building from source

```bash
cd src && zip -r9 ../fb2-night-reader.zip *
```

## License

MIT
