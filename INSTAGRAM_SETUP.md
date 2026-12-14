# Instagram live feed: requirements & setup

**Every photo on the site comes from Instagram.** There are no local or stock photos.
The access token is required: without it (or if it expires) the photo spots are empty
and the Instagram Journal section is hidden. With it, the Journal section shows the
studio's **latest posts and reels**, and every other image spot shows the posts chosen
in `src/content/instagram-media.ts`.

## How it works

```text
Page (server) ──► getInstagramFeed()  ──►  graph.instagram.com/v23.0/me/media
                     │                         (cached 1 hour with Next.js ISR)
                     └─ no token / API error ──► no photos (section hidden)
```

- Fetched **server-side**, so the token is never sent to the browser.
- Cached for `INSTAGRAM_REVALIDATE_SECONDS` (default 3600 = 1 hour). Instagram is
  called at most once an hour, no matter how many visitors arrive.
- Reels play inline in the site's modal (`media_url`). Photos and carousels open in the preview modal,
  with an "Open on Instagram" button that links to the real post.

## What the client must provide

| #   | Requirement                                                | Notes                                                                                                                                             |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Instagram professional account** (Business _or_ Creator) | Free: Instagram app → Settings → Account type and tools → _Switch to professional account_. A personal account cannot use the API.                |
| 2   | **Meta developer account**                                 | https://developers.facebook.com, logged in with a Facebook account that you or the client controls.                                               |
| 3   | **A Meta app** with the _Instagram_ product                | Create app → type **Business** → add **Instagram** → _API setup with Instagram login_.                                                            |
| 4   | Instagram account linked to the app                        | In the app dashboard: _Generate access tokens → Add account_, then log in as **@cineflora_films**. Permission needed: `instagram_business_basic`. |
| 5   | **Long-lived access token**                                | Generated in that same dashboard (valid **60 days**).                                                                                             |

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

## Instagram photos across the whole site

Besides the Journal section, every image spot on the site (hero slideshow,
manifesto, portfolio, traditions, services, testimonials and booking backgrounds)
can show a chosen Instagram post. The list lives in
`src/content/instagram-media.ts`:

```ts
'hero-1': 'https://www.instagram.com/p/DQHljg6EngO/',
'tradition-03': 'https://www.instagram.com/reel/Db5x_-Nh7UW/',
```

- Paste any post or reel URL (tracking parameters like `?utm_source=` are fine).
- Reels show their cover frame; carousels show their first slide.
- Posts must belong to the account the access token is for.
- With no token, or if a post can't be found, that spot shows no photo (just the
  section's background colour).
  Missing posts are logged in the server console as `[instagram] Post … not found`.
- Instagram serves photos at max 1080px wide, so full-screen spots (hero,
  backgrounds) look softer than original exports.

## Keeping the token alive (important)

Long-lived tokens **expire after 60 days**. Refresh before then (the token must be at
least 24 hours old):

```bash
curl "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=$INSTAGRAM_ACCESS_TOKEN"
```

Put the returned `access_token` back into the hosting env vars. Set a calendar reminder
every ~50 days. **If the token expires, the site loses all its photos** until a new
token is added. Text, booking and layout keep working, but the page looks bare.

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
