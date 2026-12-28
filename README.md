# Manu Murimi — iGaming Writer Portfolio

A lightweight, responsive static portfolio website built with HTML, CSS and vanilla JavaScript.

## Before publishing: personalize these items

1. Add your portrait as `images/profile.jpg` (square or portrait crop works best).
2. The portfolio has been pre-populated with the nine article links listed on your existing Clippings.me page. Review titles, descriptions and links before publishing, and add any missing samples to `articles.json`.
3. In `contact.html`, replace `YOUR-EMAIL@example.com` with your professional email address and update the LinkedIn link to your profile.
4. In the footer and navigation, update the generic LinkedIn links to your actual profile.
5. In `index.html`, replace `YOUR-SITE.pages.dev` in the Open Graph URL after you know your deployed address.
6. Add confirmed qualifications and work-history details to `about.html`. The About page uses the 6+ years of iGaming expertise and specializations stated on your Clippings.me profile. Add any confirmed qualifications or employment details you want to show.

## Add a portfolio article

Open `articles.json` and add an object inside the main array:

```json
{
  "title": "Your published article title",
  "publication": "Publication name",
  "category": "Casino Reviews",
  "description": "A short, accurate description of the article.",
  "url": "https://publication.example/your-article",
  "year": "2026",
  "featured": true
}
```

Use `featured: true` to show the article on the homepage. Set it to `false` to keep it on the full portfolio page only.

Categories are generated automatically from the category values in the JSON file. Keep category spelling consistent.

## Test locally

Because the portfolio is loaded with `fetch()`, open it through a local web server rather than double-clicking `index.html`.

If you have Python installed, run this from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish free with GitHub and Cloudflare Pages

1. Create a GitHub account at https://github.com/signup.
2. Create a new **public** repository, for example `manu-murimi-portfolio`.
3. Upload the contents of this folder to the repository. Make sure `index.html` is at the repository root, not inside another nested folder.
4. Create or sign in to a Cloudflare account at https://dash.cloudflare.com/sign-up.
5. In Cloudflare, open **Workers & Pages** (the dashboard wording may vary), choose **Create**, then **Pages** / **Connect to Git**.
6. Connect GitHub and select `manu-murimi-portfolio`.
7. For a plain HTML site, select no framework / None. Leave the build command blank. Set the output directory to `/` or the repository root as the interface requests.
8. Deploy. Cloudflare will provide a `*.pages.dev` address.
9. Open the deployed address and test every page, article link, category filter, search and contact link.

## Updating the site later

Edit `articles.json` or other files in GitHub and commit the changes. Cloudflare Pages will automatically redeploy the site after the repository is updated.

## Notes

- This is a static website; it does not include a WordPress-style admin dashboard.
- Article filtering and search run in the visitor's browser.
- The site uses Google Fonts when an internet connection is available, with system-font fallbacks.
- The portrait is not included. Add your own image as `images/profile.jpg`.
- Replace all example article links before sharing the portfolio publicly.
