# Our Pot website

The landing page and privacy notice of [Our Pot](https://play.google.com/store/apps/details?id=com.ourpot.app), live at https://our-pot-site.kivov-digital.workers.dev. Built with Next.js as a static export and served by Cloudflare Workers.

## Development

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export → ./out
```

The privacy notice is [public/privacy-notice.html](./public/privacy-notice.html), edited by hand. The site's public address is in [lib/site.ts](./lib/site.ts).

## Deployment

Pull requests go into `develop`. Cloudflare builds every branch and posts a preview link on the pull request; the preview of `develop` is https://develop-our-pot-site.kivov-digital.workers.dev.

Every push to `main` goes live through [deploy-site.yml](./.github/workflows/deploy-site.yml).
