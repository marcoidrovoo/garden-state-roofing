# Garden State Roofing Demo

Concept demo site for a New Jersey roofing company using plain HTML/CSS/JS.

## Run locally

Option 1: Open `index.html` directly in your browser.

Option 2: Serve locally (recommended for routing consistency):

```bash
python3 -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deploy to Netlify

Drag-and-drop method:
1. Go to Netlify and choose **Add new site -> Deploy manually**.
2. Drag the entire project folder into the upload area.
3. Netlify will generate a live URL.

Git-based method:
1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site -> Import from Git**.
3. Select the repository and deploy with default settings.

## Adding real photos

This demo uses gradients and placeholder blocks for speed. To add real photos:
- Place images in `assets/` (e.g., `assets/project-1.jpg`, `assets/project-2.jpg`).
- Update the project cards and modal gallery in `index.html` to use `<img>` tags or CSS background images.
- Optional: add a hero photo or crew shot in `about.html`.

## Notes

- All copy is demo-safe and does not include real licensing numbers or certifications.
- Financing copy is generic and marked as demo.
