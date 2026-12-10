# Rajeev Singh Jadon · Portfolio and Field Notes

A static portfolio and technical blog. The homepage is rendered from `site/portfolio.json`, and posts live in `content/posts/`.

## Preview locally

Run `npm run dev` and open <http://127.0.0.1:4173>. This uses Node.js and npm to run the scripts, Ruby with RDoc to build, and Python 3 to serve the files. There are no npm packages to install. After editing content, run `npm run build` in a second terminal and refresh. You can also build directly with `ruby site/build.rb`.

## Publish a post

1. Save a Markdown file such as `content/posts/observability-costs.md`. The filename becomes the public path `/blog/observability-costs/`. You can upload the file to that folder with GitHub’s **Add file → Upload files**.
2. Add this metadata at the top, with double quotes around text values.

   ```markdown
   ---
   title: "What I learned about observability costs"
   description: "A practical look at the sources of observability spend."
   date: "2026-12-10"
   tags: ["Observability", "AWS"]
   ---

   Start writing here. Use Markdown headings, lists, links, and fenced code.
   ```

3. Preview the article. When GitHub Pages is configured, merging to `main` rebuilds and publishes the portfolio, blog index, article, RSS feed, and sitemap.
4. Publish the same article on Medium and AWS Community using their editors. Link back to the article on your portfolio from each copy. Once those URLs are live, add `medium: "https://…"` and/or `aws_community: "https://…"` to the front matter and commit again. The site shows only the publication links you supply.

## Host the site

For GitHub Pages, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The included workflow runs on pushes to `main` and can also run from the Actions tab. Pages supplies the public URL to the build.

For Vercel, import this repository with the repository root as the Root Directory. The checked-in `vercel.json` sets the build command and serves the generated `dist/` directory. The build uses Vercel’s production domain for canonical links and RSS when system environment variables are exposed. Set `SITE_URL` to override it.

For another static host, set `SITE_URL` to the public base URL (including any project subpath), build with `ruby site/build.rb`, and serve `dist/`. The public URL is used for canonical links, RSS, and the sitemap. To override the existing Formspree contact endpoint, set `CONTACT_FORM_URL` in the build environment or as a GitHub Actions repository variable.

The previous `/node-debug-automation/` URL serves the article with a canonical link to the new blog address on production builds.
