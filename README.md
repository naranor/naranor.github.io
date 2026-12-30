# naranor portfolio

Static landing page for the open-source projects of [naranor](https://github.com/naranor).

The site is plain HTML, CSS, and JavaScript. It builds to static files in `dist/` and needs no backend.

## Local development

```bash
npm run build
npm run preview
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

You can also serve the repository root:

```bash
npm run dev
```

Stars and last-updated dates load from the public GitHub API. If the request fails or is rate-limited, the page keeps the hardcoded fallback values.

## Deploy to GitHub Pages (`naranor.github.io`)

This repository is meant to be copied unchanged into a GitHub user site.

1. Create a public repository named `naranor.github.io` on the `naranor` account.
2. Push this project to that repository (`main` branch).
3. In the repository settings, open **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. The workflow in `.github/workflows/pages.yml` builds `dist/` and deploys it.

After the first successful run, the site is available at [https://naranor.github.io](https://naranor.github.io).

The same workflow also works for a project site. For a project site, keep asset paths relative (this site already uses `./styles.css` and `./app.js`).

## Custom domain (CNAME)

1. Add a `CNAME` file at the repository root. The file must contain only the domain, for example:

   ```
   example.com
   ```

2. `npm run build` copies `CNAME` into `dist/` when the file exists.
3. At your DNS provider:
   - Apex domain (`example.com`): create `A` records for GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) or an `ALIAS`/`ANAME` to `naranor.github.io`.
   - Subdomain (`www.example.com`): create a `CNAME` record pointing to `naranor.github.io`.
4. In **Settings → Pages**, enter the custom domain and enable **Enforce HTTPS** after DNS resolves.

Do not commit an empty `CNAME` file.
