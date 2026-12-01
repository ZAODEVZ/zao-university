# Track 4: Web UI

Now make it look like your brand: your story, your links and a sign-up form that saves to Supabase.

Finish [Track 3](03-supabase.md) first.

## Todos

- [ ] Pick your brand basics and write them in your repo's README: 2 colours (as hex codes, for example `#0d1b2a` and `#f2b632`), 1 font from [Google Fonts](https://fonts.google.com), and your logo file.
- [ ] Add your logo to the repo (`logo.png`, square, at least 512 px). Use your own art or art you have the rights to.
- [ ] Rebuild `index.html` with these sections, top to bottom:
  - **Header:** logo and brand name
  - **Story:** 2 to 3 short lines on who you are and what you make
  - **Links:** music, socials, store, each as a button
  - **Sign-up:** an email box and a button
  - **Footer:** your name and the year
- [ ] Make it work on a phone: open the site on your phone and fix anything that's cut off or too small.
- [ ] Connect the sign-up form to Supabase. Copy [starters/api/signup.js](../starters/api/signup.js) into your repo as `api/signup.js` (Vercel turns it into `/api/signup`) and [starters/package.json](../starters/package.json) into the repo root, and paste [starters/signup-form.html](../starters/signup-form.html) into your page. The function reads `SUPABASE_URL` and `SUPABASE_ANON_KEY` from Vercel, so the keys never appear in your page code.
- [ ] Test it: sign up with your own email, then check the row appears in Supabase.
- [ ] Share the link in the ZAO Devz Telegram and ask two people for one thing to improve.

## Check

- The site shows your logo, colours, story and links, and reads well on a phone.
- A sign-up from the live site appears in your Supabase table.
- No key or password appears anywhere in your GitHub repo.

## After this

You now have a brand page you own end to end: code on GitHub, live on Vercel, and data in Supabase. Next steps can be a releases page, an events list, or opening a Hearth for your project on [Sparkz](https://trysparkz.com).
