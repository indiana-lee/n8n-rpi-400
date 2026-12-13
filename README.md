# rpi-n8n landing page

A small, static, multilingual information site for GitHub Pages. It has no backend, database, build step, or third-party runtime dependencies.

## Preview locally

From this folder, start Python's built-in local web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser to view the landing page. Stop the server with **Ctrl+C**. Alternatively, open `index.html` directly in a browser or use any local static web server. The first visit is in English. Use **Language** to switch between English and Simplified Chinese; the selected language is remembered on the device and carried between the home and privacy pages.

## Publish with GitHub Pages

1. Push the contents of this folder to the repository's publishing branch (or the configured `/docs` folder).
2. In the repository settings, enable GitHub Pages for that branch and folder.
3. Keep `index.html`, `privacy.html`, `site.webmanifest`, and `assets/` together at the published root. The 512 x 512 app icon is `assets/app-icon-512.png`.

The site uses relative asset and page links, so it works from a project-site URL such as `https://username.github.io/repository/` as well as a custom domain.

## Configure user support

The User Support buttons are configured to send to `tara_indy_consulting@icloud.com`. To change the destination, update `supportEmail` in `assets/site-config.js`.

## Add a language

Add the language's translations to `translations` in `assets/site.js`, add an option with the matching language code to the language menu in both HTML pages, and the language will be available on both pages. English remains the fallback for an unknown language code.
