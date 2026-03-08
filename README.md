# Thailand Program 2026 – Full Folder Version

This is a static bilingual website framework for the Bangkok Master's Satsang program.

## Files
- `index.html` = Home page
- `program.html`, `general.html`, etc. = inner pages
- `styles.css` = shared styling
- `content.js` = almost all editable text in English and Thai
- `app.js` = shared rendering + language switching
- `assets/logo-placeholder.svg` = replace with your real logo
- `CNAME` = custom domain for GitHub Pages

## Quick edit workflow
1. Replace the text inside `content.js`
2. Replace `assets/logo-placeholder.svg` with your actual logo file
3. If you change the logo filename, update the `<img src>` inside each HTML file
4. Upload the whole folder to GitHub

## Run locally like a developer
### Option A: VS Code + Live Server
1. Open this folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html`
4. Choose **Open with Live Server**

### Option B: Python server
Open terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open:

```bash
http://localhost:8000
```

If your computer uses `python3`, run:

```bash
python3 -m http.server 8000
```

## Deploy to GitHub Pages
1. Create a GitHub repository
2. Upload all files from this folder
3. Go to **Settings > Pages**
4. Deploy from the main branch
5. Keep the `CNAME` file if your custom domain is `www.thailandprogram.org`
6. Point your DNS records to GitHub Pages

## Hosting options
- GitHub Pages = simplest for this site
- Cloudflare Pages = great if your DNS is in Cloudflare
- Netlify = good if you want previews and future forms
