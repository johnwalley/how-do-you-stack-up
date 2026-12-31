![screenshot](https://user-images.githubusercontent.com/981531/37679365-9c893db8-2c78-11e8-8bd9-de2eb3a8a1c3.png)

## Development

Requires Node 26 (pinned in `.node-version`) and pnpm (the version is pinned in `package.json`; `corepack enable` picks it up).

```sh
pnpm install
pnpm dev       # Vite dev server
pnpm test      # Vitest
pnpm build     # production build in ./build
```

## Deployment

The site deploys to [Cloudflare Pages](https://developers.cloudflare.com/pages/) as the `how-do-you-stack-up` project. Settings live in `wrangler.toml`.

**From your machine** (direct upload):

```sh
pnpm wrangler login   # first time only
pnpm pages:deploy     # builds, then uploads ./build
```

`pnpm pages:dev` serves the production build locally through the Pages runtime.

**From Git** (deploys on every push): in the Cloudflare dashboard, go to Workers & Pages → Create → Pages → Connect to Git, choose this repository, and use:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `pnpm build` |
| Build output directory | `build` |

Cloudflare finds pnpm through `pnpm-lock.yaml`. Its build image ships pnpm 10.11.1, the version pinned in `package.json`. If you change that pin, set a `PNPM_VERSION` environment variable in the Pages project to match.

A Pages project uses either direct upload or Git, not both, so choose one when you create it.
