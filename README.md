# Where They Stand

A nonpartisan website that shows how members of Congress actually voted, in plain words, with both sides' case and a link to the public record for every vote.

It's a static site: plain HTML and JSON files in `site/`, with no server and no database. A weekly GitHub Action refreshes the data, and GitHub Pages publishes it for free.

## Put it online (about 15 minutes)

1. **Create a GitHub account** if you don't have one, then create a new **public** repository (for example `where-they-stand`).
2. **Upload this folder's contents** to it. Either drag the files into "Add file → Upload files", or from a terminal run:
   ```
   git init && git add . && git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/where-they-stand.git
   git push -u origin main
   ```
3. **Turn on Pages:** Settings → Pages → Source: **GitHub Actions**.
4. **Allow the data bot to save:** Settings → Actions → General → Workflow permissions → **Read and write permissions**.
5. **Run it once:** Actions tab → "Publish site" → Run workflow. Your site appears at `https://YOUR-NAME.github.io/where-they-stand/`.
6. **Error reports** open issues on the repository named in `site/config.json` (`"repo"`). The site's "Report an error" button then opens a pre-filled GitHub issue. You can also set `"email"` if you want reports by email (that address becomes visible to anyone who reports).

## Use your own domain

Buy a domain (for example from Cloudflare, Namecheap or Porkbun). In the repository go to Settings → Pages → Custom domain, enter it, and follow GitHub's instructions to add the DNS records. Tick **Enforce HTTPS** once it's ready.

## How the data stays current

`.github/workflows/update-data.yml` runs every Thursday (and any time from the Actions tab):

- **Roster:** downloads the public-domain [congress-legislators](https://github.com/unitedstates/congress-legislators) list and rebuilds `site/roster.json`, recording who joined and who left.
- **Every roll call:** downloads [Voteview](https://voteview.com) data for the 119th and 120th Congresses and rebuilds `site/rc/`.
- **Featured votes:** re-checks every featured vote in `site/votes.json` member by member against the official record, and corrects any difference. The log in the Actions run lists each check (`diffs=0` means it matched).

If anything changed, it commits the new files, and "Publish site" redeploys.

## Adding a featured vote

Featured votes live in `site/votes.json` → `bills`. Add an entry with a plain summary (`plain`), each side's case (`pro`, `con`), a yes/no question (`q`), sources (`src`), and for each chamber `{"date", "rc" (the Voteview roll-call number), "d" (each party's default vote), "over": {}}`. The next data run fills in every member's actual vote. Follow the selection rules on the site's How it works page.

## Governors and mayors

`site/local.json` lists every governor (with governors-elect from the November 2026 election) and the mayors of the 50 largest cities. It's updated by hand: edit `scripts/make_local.py` and run `python3 scripts/make_local.py` from the repository root. Governors-elect replace the current governor on the date in `switch` (Feb 1, 2027).

## Community report cards (off in this version)

Ratings of governors and mayors currently stay on each visitor's device, and the site sends nothing to any server. The code for shared results (email sign-in, a Supabase database and a Cloudflare Turnstile bot check) is included but switched off.

To switch it on later:

1. Create a Supabase project, keep **Email** sign-in on and **anonymous sign-ins off**, and run `supabase/setup.sql` in the SQL Editor.
2. Under Authentication → URL Configuration, set the Site URL and a Redirect URL to the site's address.
3. Connect an email sender (for example Brevo) under Authentication → Emails → SMTP, and turn on CAPTCHA (Turnstile) under Attack Protection.
4. In `site/config.json`, set `supabaseUrl`, `supabaseKey` (the publishable key, never the secret key), `turnstileSiteKey`, and `"community": true`.
5. In `site/index.html`, add the Supabase project address to `connect-src` and `https://challenges.cloudflare.com` to `script-src`, `frame-src` and `connect-src` in the Content-Security-Policy.
6. Update the Privacy page.

## Corrections

Confirmed fixes go in `site/corrections.json` (`date`, `type` = `correction` or `check`, `what`, `fix`, optional `src`). They're shown on How it works.

## What works differently off claude.ai

The site was first built as a Claude artifact. On your own domain:
- **Translation:** menus and buttons are translated into 12 languages. Longer text stays in English, because the full-page translation used Claude.
- **Share image:** still works. Saving falls back to the browser's normal download.
- **"My area" community answers:** still hidden. They need a real backend (for example Supabase) before they can go live.

## Data sources and credit

- Roll calls: Voteview, Lewis et al., *Voteview: Congressional Roll-Call Votes Database* (UCLA), compiled from House Clerk and Senate records.
- Members: the `congress-legislators` project (public domain).
- Districts, places, ZIP areas and population: U.S. Census Bureau (public domain).
- National map: `us-atlas`, from Census data.

Rebuilding the maps needs the Census files described at the top of each script in `scripts/`. The weekly update doesn't need them.

## License

Choose a license before you invite contributors. MIT is common for code like this.
