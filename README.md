This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Desktop (Electron) Development

The desktop shell wraps the same Next.js app. To iterate locally:

1. Install dependencies with `npm install` (includes Electron tooling).
2. Run `npm run desktop:dev` to start `next dev` and launch Electron once the dev server is ready.

Electron receives the dev URL via `NEXT_DEV_SERVER_URL`, so hot reload works exactly like the browser version.

## Packaging a Desktop Build

The production desktop flow now relies on the Next.js **standalone** output (server actions stay fully supported):

1. Run `npm run desktop:build`.
	- `npm run build` generates `.next/standalone` plus `.next/static`.
	- `npm run electron:build` packages those artifacts via `electron-builder` (see `extraResources`).
2. The resulting installer/executable lands in `release/` (Windows NSIS by default).

At runtime the Electron main process boots the bundled Next standalone server inside a sandboxed Node process and points the BrowserWindow at `http://127.0.0.1:<ephemeral-port>`. This keeps every server action, API route, and session helper functional even when the device is offline.

If you also deploy the Next app to the web, set `NEXT_PROD_SERVER_URL` before running `npm run electron:build`. The desktop shell will try that remote URL first and automatically fall back to the embedded standalone server if the network load fails.

To tweak metadata, targets, or icons, edit `electron-builder.config.js` and drop replacements in `assets/`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
