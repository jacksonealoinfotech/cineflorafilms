# Instagram live feed: requirements & setup

The **Instagram Journal & Reels** section already works without any setup: it shows
8 curated default posts (`fallbackInstagramPosts` in `src/lib/instagram.ts`).
Once an access token is added, the same section automatically switches to the studio's
**real latest posts and reels**, and the badge changes from "Featured posts" to a green
"Live feed".

## How it works

```text
Page (server) ──► getInstagramFeed()  ──►  graph.instagram.com/v23.0/me/media
                     │                         (cached 1 hour with Next.js ISR)
                     └─ no token / API error ──► default curated posts
```

- Fetched **server-side**, so the token is never sent to the browser.
- Cached for `INSTAGRAM_REVALIDATE_SECONDS` (default 3600 = 1 hour). Instagram is
  called at most once an hour, no matter how many visitors arrive.
- Reels play inline in the site's modal (`media_url`). Photos and carousels open in the preview modal,
  with an "Open on Instagram" button that links to the real post.

## What the client must provide

| #   | Requirement                                                | Notes                                                                                                                                            |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Instagram professional account** (Business _or_ Creator) | Free: Instagram app → Settings → Account type and tools → _Switch to professional account_. A personal account cannot use the API.               |
| 2   | **Meta developer account**                                 | https://developers.facebook.com, logged in with a Facebook account that you or the client controls.                                              |
| 3   | **A Meta app** with the _Instagram_ product                | Create app → type **Business** → add **Instagram** → _API setup with Instagram login_.                                                           |
| 4   | Instagram account linked to the app                        | In the app dashboard: _Generate access tokens → Add account_, then log in as **@cineflora_films**. Permission needed: `instagram_business_basic`. |
| 5   | **Long-lived access token**                                | Generated in that same dashboard (valid **60 days**).                                                                                            |

Because the site only reads the studio's **own** account, which has a role on the app,
the app can stay in Development mode. **No App Review is needed.**

> Note: the old _Instagram Basic Display API_ was shut down by Meta in December 2024.
> This project uses its replacement, the **Instagram API with Instagram Login**.

## Setup steps (developer)

1. Copy the env template and paste the token:

   ```bash
   cp .env.example .env.local
   # .env.local
   INSTAGRAM_ACCESS_TOKEN=IGAA...your-long-lived-token
   ```

2. On the hosting provider (Vercel, Netlify, etc.), add the same variable under
   _Environment Variables_ and redeploy.

3. Test the token directly:

   ```bash
   curl "https://graph.instagram.com/v23.0/me/media?fields=id,caption,media_type,permalink&limit=3&access_token=$INSTAGRAM_ACCESS_TOKEN"
   ```

## Keeping the token alive (important)

Long-lived tokens **expire after 60 days**. Refresh before then (the token must be at
least 24 hours old):

```bash
curl "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=$INSTAGRAM_ACCESS_TOKEN"
```

Put the returned `access_token` back into the hosting env vars. Set a calendar reminder
every ~50 days. If the token does expire, the site does **not** break: it quietly falls
back to the default posts until a new token is added.

## Optional: show new posts instantly

By default new posts appear within an hour. To refresh immediately (for example from a
Make/Zapier "new Instagram post" trigger, or a cron job), set
`INSTAGRAM_REVALIDATE_SECRET` and call:

```bash
curl -X POST https://YOUR-DOMAIN/api/instagram/revalidate \
  -H "Authorization: Bearer $INSTAGRAM_REVALIDATE_SECRET"
```

## Environment variables

| Variable                       | Required      | Default | Purpose                               |
| ------------------------------ | ------------- | ------- | ------------------------------------- |
| `INSTAGRAM_ACCESS_TOKEN`       | for live feed | —       | Long-lived Instagram token            |
| `INSTAGRAM_GRAPH_VERSION`      | no            | `v23.0` | Graph API version                     |
| `INSTAGRAM_REVALIDATE_SECONDS` | no            | `3600`  | Cache duration                        |
| `INSTAGRAM_REVALIDATE_SECRET`  | no            | —       | Protects the instant-refresh endpoint |

## Good to know

- Meta may omit `media_url` for reels with copyrighted music. Those reels still
  show their thumbnail and link to Instagram, but they cannot play inline.
- Instagram CDN image links expire after a while. The hourly refresh fetches fresh
  links, so this is handled automatically.
- **No-code alternative:** if the client would rather not manage tokens, a service like
  Behold.so (it handles token refresh) can provide a JSON feed URL. Point
  `getInstagramFeed()` in `src/lib/instagram.ts` at that URL and map its fields.
  Everything else stays the same.
- To change the default posts, edit `fallbackInstagramPosts` in `src/lib/instagram.ts`.
