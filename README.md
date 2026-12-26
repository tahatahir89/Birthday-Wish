# Mehak's birthday site
Run: `npm install` then `npm run dev`.
- Photos and captions: `public/photos/` and `photos` in `src/content.js`.
- Letter, message, wishes: `src/content.js` (keep the blank lines between letter paragraphs).
- Headings and final message: `src/App.jsx`.
- Music: main song `public/music.mp3`; each photo has its own `music` entry in `src/content.js` (files in `public/audio/`).
- Vercel: push to GitHub, then vercel.com > Add New Project > import > Deploy (Vite is auto-detected).
Note: anything deployed, including photos, is visible to anyone with the link.
