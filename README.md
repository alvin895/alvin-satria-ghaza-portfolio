# ALSAGH Portfolio

Personal portfolio for Alvin Satria Ghaza, built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The production build creates a static export in `out/`.

## Cloudflare Pages architecture

The current application is suitable for a static Cloudflare Pages deployment:

- Build command: `npm run build`
- Output directory: `out`
- Node.js: `20`
- Workers: not required for the current client-only portfolio
- Static export: enabled

No deployment, DNS, GitHub repository, or Cloudflare account settings are configured by this repository. Add a Pages project and connect the repository only after explicit deployment approval.

## LOG archive data and assets

The LOG section is maintained in `src/data/portfolioData.ts`:

- Add every certificate to the single `portfolioData.certificates` array. Put its PDF in `public/certificates/` and set `pdfUrl` to the matching root-relative path. The current records use `cisco-network-defense.pdf`, `aws-cloud-foundations.pdf`, `redhat-system-administration-ii-rh134.pdf`, `junior-mobile-programmer.pdf`, and `omada-ocna-routing-switching.pdf`. Missing files are reported in the UI rather than linked as working downloads.
- Add projects to `portfolioData.projects`. Keep `title` and `repositoryName` aligned with the actual repository. Set `repositoryVisibility` to `public`, `private`, or `unverified`; only add `githubUrl` after confirming the exact repository. Leave `description` and `technologies` empty/omitted when they have not been verified.
- Each project uses its `mediaFolder` under `public/projects/`. Put an optional cover at `images/cover.jpg` and set `image` to that root-relative path. Add `images/image-01.jpg` through `images/image-10.jpg` to the project's `images` array for the detail-gallery carousel. Only explicitly listed image paths are checked and shown. Add a project PDF at the folder root and set `pdfFileName` (for example, `documentation.pdf`).
- Add Learning entries to the `logLearning` array with an official `documentationUrl` and a Simple Icons logo imported from `simple-icons`. Learning cards open the documentation in a new tab. Grafana Alloy uses the official Grafana mark because the icon package does not provide a separate Alloy mark.

Use root-relative public paths (for example, `/projects/styleversepeeps-devops/images/cover.jpg`) in project records; files under `public/` are served from the site root.
