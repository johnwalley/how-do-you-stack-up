![screenshot](https://user-images.githubusercontent.com/981531/37679365-9c893db8-2c78-11e8-8bd9-de2eb3a8a1c3.png)

## Deployment

The site deploys to [Cloudflare Pages](https://developers.cloudflare.com/pages/) as the `how-do-you-stack-up` project. Settings live in `wrangler.toml`, and the Node version is pinned in `.node-version`.

**From your machine** (direct upload):

```sh
npx wrangler login   # first time only
npm run deploy       # builds, then uploads ./build
```

`npm run pages:dev` serves the production build locally through the Pages runtime.

**From Git** (deploys on every push): in the Cloudflare dashboard, go to Workers & Pages → Create → Pages → Connect to Git, choose this repository, and use:

| Setting | Value |
| --- | --- |
| Framework preset | Create React App |
| Build command | `npm run build` |
| Build output directory | `build` |

A Pages project uses either direct upload or Git, not both, so choose one when you create it.
