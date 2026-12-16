# JRAY · Trust Node Logic

[Trust Node Logic](https://trustnodelogic.com/) is the official home of Justin Ray's music technology lab. This repository builds a static JRAY profile with direct links to the lab. It does not host a copy of the lab's content.

## Shareable paths

Append these paths to the deployed site root. The landing page links straight to each destination. Short paths also work on static hosting via an immediate HTML redirect and a visible fallback link.

| Path | Destination |
| --- | --- |
| `lab/` | [Trust Node Logic](https://trustnodelogic.com/) |
| `projects/` | [Browser audio tools](https://trustnodelogic.com/projects.html) |
| `music/` | [Music catalog](https://trustnodelogic.com/music.html) |
| `field-notes/` | [Research and field notes](https://trustnodelogic.com/field-notes.html) |
| `about/` | [Justin Ray](https://trustnodelogic.com/about.html) |

Edit the destinations in `App.tsx`. The static links, shortcut pages and profile schema share those values. Redirects have a fixed destination, a canonical link to that destination and a noindex directive.

## Build and preview

Run `npm ci`, then `npm run build` and `npm run preview`. Use the production preview to test the shortcuts, which Vite creates during the build. The browser needs no JavaScript.

Publish the contents of `dist/` with directory indexes enabled. Relative assets work at a domain root or in a project folder. The existing GitHub Actions workflow deploys from main when GitHub Pages is configured for Actions.

Set the optional build environment variable `SITE_URL` to the confirmed public HTTPS address of this profile, including the trailing slash and any project folder. Without that value the page omits host-specific canonical and sharing URLs. Its structured data always references the official Trust Node Logic website, organization and person identifiers.
