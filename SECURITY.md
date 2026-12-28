# Security

Where They Stand is a static website. It has no server, no user accounts in this version, and no database. Visitors' answers stay in their own browser.

## Reporting a problem

If you find a security or privacy problem, please report it privately with GitHub's **Report a vulnerability** button on this repository's Security tab, rather than opening a public issue. We aim to reply within a week.

## What's in place

- Served only over HTTPS by GitHub Pages.
- A Content-Security-Policy that allows code, fonts and data only from the site itself.
- No third-party scripts, fonts, trackers, analytics or cookies.
- GitHub Actions pinned to exact versions, with the fewest permissions they need.
- Data comes from public, official sources (Voteview, the House Clerk, the Senate, the Census Bureau), and every featured vote links to its source.
