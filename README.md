# Moxor Games website

Source for the official Moxor Games static website: [www.moxorgames.com](https://www.moxorgames.com/).

## Local preview

Run a static web server from the repository root, for example using the Live Server extension in Visual Studio Code or:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in your browser. No application build or package installation is required to preview the HTML, CSS and JavaScript.

## Publishing

The site is hosted on GitHub Pages from the `main` branch. Changes merged into `main` are built and deployed by GitHub Pages. Keep `CNAME` (custom domain), `robots.txt`, and `sitemap.xml` intact unless deliberately changing their configuration.

The original GitHub Skills course was completed; its training workflows are no longer part of the website.
