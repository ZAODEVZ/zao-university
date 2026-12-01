# Track 2: Vercel

Vercel puts your GitHub repo on the web. Every time you commit, the site updates on its own.

Finish [Track 1](01-github.md) first.

## Todos

- [ ] Sign up at [vercel.com](https://vercel.com/signup) with **Continue with GitHub**, using the same GitHub account.
- [ ] In your brand repo, add a file named `index.html` with this in it, and commit:

  ```html
  <!doctype html>
  <html lang="en">
    <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>My Brand</title></head>
    <body><h1>My Brand</h1><p>One line about what I do.</p></body>
  </html>
  ```

- [ ] In Vercel, choose **Add New**, then **Project**, pick your brand repo, and press **Deploy**. Leave the settings as they are.
- [ ] Open the address Vercel gives you (it ends in `.vercel.app`). That's your site.
- [ ] Change the text in `index.html` on GitHub and commit. Watch Vercel deploy it again in about a minute.
- [ ] Optional: in the project's **Settings**, then **Domains**, add a domain you own and follow the DNS steps it shows.

## Check

- Your `.vercel.app` address shows your page.
- A commit on GitHub shows up on the site without you doing anything else.

## Words you'll see

- **Deploy:** putting a version of your site live.
- **Preview:** a test copy Vercel makes for changes on other branches, so you can check before going live.
- **Environment variables:** settings and secret keys kept in Vercel, not in your repo. You'll use these in track 3.
