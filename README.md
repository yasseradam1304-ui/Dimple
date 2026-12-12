# Dimple

A static, browser-based tool for understanding large folders through an
interactive Mermaid structure map.

## Files

- `index.html` — application page.
- `dependency-tree.css` — interface styles.
- `dependency-tree.js` — file explorer, analysis interface, and graph rendering.
- `dependency-analyzer.worker.js` — local file scanning and dependency detection.

No build step or package installation is required.

## Run locally

Serve this directory over HTTP, then open `http://localhost:8000` in a
modern browser. For example, with Python installed:

```powershell
cd dependency-explorer
python -m http.server 8000
```

The browser's local-folder picker requires a browser that supports selecting
directories. Files are analyzed locally and are not uploaded.

## Publish

Upload the contents of this directory to a static web host, such as GitHub
Pages. Set the published directory to the directory containing `index.html`.
The app loads Mermaid and SVG pan/zoom from jsDelivr, so an internet connection
is required to render the interactive graph.

The scanner lists files of all types and analyzes readable text files. Binary
files remain visible but are not interpreted. Dependency detection is heuristic
and depends on recognizable imports or local file references.
Generated and dependency directories are skipped. Analysis is limited to
15,000 files, 2 MiB per file, and 512 MiB of text; the graph displays up to
260 connected text files.

The interface supports French, English, Spanish, and Arabic. It includes dark
and light themes and a logo placeholder in `index.html`.

The Dimple logo is stored as `Dimple logo.svg` and is used in the header and
browser favicon.

## Search engines (SEO)

`index.html` ships with a title, description, canonical URL, Open Graph /
Twitter cards, JSON-LD (`WebSite` + `WebApplication`) and icons. `robots.txt`,
`sitemap.xml` and `site.webmanifest` are included. The placeholders
`__SITE_URL__` and `__LASTMOD__` are replaced automatically by the GitHub
Actions workflow with the real public URL and the deployment date.
To make the site appear quickly in Google and Bing, add it to Google Search
Console and Bing Webmaster Tools and submit `sitemap.xml`.
