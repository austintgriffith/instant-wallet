# Instant Wallet

**Read `EXPECTATIONS.md` first, before any work.** It's what the wallet must always do, in priority order. A
change that breaks one doesn't ship. The highest: I should never see memory errors coming from the wedgie.

**Clear signing:** read `../clear-descriptors/MAP.md` first (all the repos, the marks). A call no one can read gets a descriptor, never new code.

Before pushing a UI change: `node web/tools/same-check.mjs` (seconds). When Austin gives a new "always do X" rule, add it to
EXPECTATIONS.md #2 and to that check in the same change, then fix every place it fails.

**The store (Upstash):** `docs/STORE.md` says where it is, where its keys are and what breaks without it. Don't ask Austin.

**Two modes:** read `docs/MODES.md` before any CROPS, privacy, proving or rate-limit work. A copy on your own computer
is "mountain man": as CROPS as possible, on by default, whatever it costs. instantwallet.io and the app are "finance
bro": very smooth, no added waits or node calls. A setting that trades one for the other takes its default from
`web/lib/mode.ts`, never `isLocal()`.

## What to show first (Austin, 11-30)

Any picture or blurb of Instant Wallet (store screenshots, share cards, a README top) leads with the wallet itself and
these points: fast (a wallet in seconds), clean, no seed phrase, social recovery, backed by Safe. The model is the share
card, `web/public/og4.png`. Never lead with another site's page.

## Security (2027 mode)

**Read `2027.md` first.** It says how the Dec 27, 2026 attack happened and the rules every project keeps.
This repo moved from the bot account to `austintgriffith/instant-wallet` on Dec 28. Commit locally; ask Austin
before pushing.

Rules this project cannot meet yet (each needs Austin's go to stay as it is):

- **Rule 1, deploy on push.** Vercel builds production from every push to `main`. A push is a deploy.
- **Rule 3, local only.** instantwallet.io is a public site by design.
- **Rule 6, secrets.** The live site's keys are Vercel settings, not Keychain. Never copy them into this folder;
  no `.env.local` with real keys here.
- **Rule 8, wallet keys.** The relay's key has to be on the server. Keep it small: gas money only.

**The first relay key `0x4cFa…8A2f` was stolen on Dec 27. Never send it money and never name it as the relay.**
It has no power over any wallet. The relay is now `0xe6a6…747F` (`RELAY` in `web/lib/safe/describe.ts`). Its key
is in Vercel and in `web/.env.local` here (gitignored), on Austin's say (12-29): it holds about $100 of gas at
most, and if it is ever emptied that tells us this machine leaked. The wedgie's name book still needs the new address.

Secrets the server reads: `RELAYER_PRIVATE_KEY`, `DROP_RELAYER_PRIVATE_KEY`, `DROP_SECRET`, `NAME_SIGNER_KEY`,
`RELAY_KV_URL`, `RELAY_KV_TOKEN`, `CDP_API_KEY_ID`, `CDP_API_KEY_SECRET`, `ALCHEMY_API_KEY`, `SAFE_API_KEY`,
`ZERION_API_KEY`, `LIFI_API_KEY`, `ALERT_MAIL_USER`, `ALERT_MAIL_PASS`, `TELEGRAM_BOT_TOKEN`,
`TELEGRAM_WEBHOOK_SECRET`, `VAPID_PRIVATE_KEY`.

Hosts the server talks to (a new one needs Austin's go): Alchemy (`*.g.alchemy.com`), Upstash (the store),
`api.safe.global`, `api.cdp.coinbase.com`, `api.coinbase.com`, `li.quest`, `api.cow.fi`, `api.dexscreener.com`,
`coins.llama.fi`, `api.zerion.io`, `whois.revoke.cash`, `sourcify.dev`, `raw.githubusercontent.com`,
`wedgie.dev`, `api.telegram.org`, `smtp.gmail.com`, browser push services, and avatar addresses users supply.

Install with scripts off: `npm ci --ignore-scripts` in `web/`, on a machine with nothing worth taking.
