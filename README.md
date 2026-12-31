# Digitalpreneurship

Local website review on Node 24. Use `npm ci` if dependencies are missing. Both modes disable indexing, live delivery and analytics. Use synthetic form inputs only.

## Default mode

```sh
PRIVATE_PREVIEW=0 npm run dev -- --webpack --hostname 127.0.0.1
```

## Draft review

Stop the previous server with Ctrl+C, then run

```sh
PRIVATE_PREVIEW=1 npm run dev -- --webpack --hostname 127.0.0.1
```

Open http://127.0.0.1:3000/ and refresh after switching. The draft banner indicates review mode. The switch controls rendering and provides no authentication. Keep the server on loopback. Contact and client links point to real destinations. Do not submit personal information.

## Production-mode local checks

```sh
npm run typecheck
node --test tests/*.test.mjs
PRIVATE_PREVIEW=0 npm run build
npm run start -- --hostname 127.0.0.1 --port 3419
```

The mode is fixed during the build. Rebuild with `PRIVATE_PREVIEW=1` for draft checks. A start-time change alone cannot switch a built site. Rebuild with 0 after reviewing drafts.

With the local server running on port 3419, run `node tests/site.cjs off` or `node tests/site.cjs on` in a second terminal. These optional browser tests require Playwright with Chromium available to Node, either locally or via NODE_PATH. They use only synthetic submissions and do not open external links.

See [review notes](docs/UPGRADE_NOTES.md) for release dependencies.
