# Hate of AI Blocker

A free browser extension for **Safari** and **Chrome** that hides YouTube comments about AI. It scans every comment against a list of 2000 keywords and phrases, then covers any match with a black bar. Click the bar to reveal the comment.

Use it as a YouTube AI comment blocker, an AI slop filter, or an anti-AI comment filter.

## What it blocks

- Comments about AI, ChatGPT, Midjourney, Sora, deepfakes, LLMs and AI art
- "AI slop", "slop", "human made slop" and "human-made"
- Misspellings and dodges such as "artifical inteligence", "ch4t gpt", "a.i", "a i slooop" and "organic stupidity"
- Works on regular videos and on YouTube Shorts comments

Words that only contain "ai" (like "aisle" or "Thailand") are left alone.

## Install on Chrome

1. Download or clone this repo
2. Open `chrome://extensions`
3. Turn on **Developer mode** (top right)
4. Click **Load unpacked** and select the `chrome` folder
5. Open YouTube

## Install on Safari (Mac)

Needs a Mac with Xcode.

1. Download or clone this repo
2. In Terminal, run:
   ```
   xcrun safari-web-extension-converter /path/to/safari --app-name "Hate of AI Blocker" --macos-only
   ```
3. In the Xcode project it opens, pick the **My Mac** destination (not "Designed for iPad") and press Run
4. In Safari, go to Settings, then Advanced, and turn on **Show features for web developers**
5. In the new Develop menu, turn on **Allow Unsigned Extensions**
6. Go to Safari Settings, then Extensions, and enable **Hate of AI Blocker**
7. Set YouTube to **Always Allow on This Website**

## Folders

| Folder | Browser |
| --- | --- |
| `chrome/` | Chrome (and other Chromium browsers like Edge and Brave) |
| `safari/` | Safari |

## Turning it off

Click the extension icon in the toolbar and use the Enabled switch.

## Keywords

The list lives in `keywords.js` in each folder. Edit it to add or remove terms.

## License

All rights reserved. See [LICENSE](LICENSE).
