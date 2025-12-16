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

The app can run inside Electron for a desktop experience:

1. Install dependencies with `npm install` (includes Electron tooling).
2. Run `npm run desktop:dev` to start the Next.js dev server and launch Electron once the server is ready.

This flow injects the dev URL into Electron via `NEXT_DEV_SERVER_URL`, so hot reload works exactly like the web app.

## Packaging a Desktop Build

1. Run `npm run desktop:build`.
2. The command exports the Next.js site (`next build` with `output: "export"`) and then packages it with `electron-builder`.
3. The generated installer/executable is placed in the `release/` directory (Windows NSIS target by default).

In production the Electron main process spins up a lightweight local HTTP server that serves the static export from the packaged `renderer/` folder. That keeps icons, fonts, and logs available even when the machine is fully offline while still matching the URL structure Next.js expects.

If you deploy the same Next.js build to a remote web host and want the desktop app to use it whenever the machine has internet access, set `NEXT_PROD_SERVER_URL` before running `npm run electron:build`. The Electron shell will attempt to load that URL first and automatically fall back to the offline bundle if the request fails, so both online and offline scenarios are supported without rebuilding.

To adjust metadata, targets, or icons, edit `electron-builder.config.js` and drop your assets in `assets/`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
