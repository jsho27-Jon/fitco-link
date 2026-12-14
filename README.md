# fitco-link

This is Jonathan's short link: **https://fitco.jsho27.workers.dev**. It opens his Muse services page. It's his own Cloudflare Worker, so it never resets or expires.

## One-time setup (Muse)

1. **Create the repo.** Make a new GitHub repo called `fitco-link` and commit these three files to it unchanged.
2. **Create the Worker.** In Cloudflare, go to **Workers & Pages → Create → Create Worker** and name it exactly `fitco`. Deploy the Hello World sample; you don't need to edit any code.
3. **Connect it to GitHub.** On the `fitco` Worker, go to **Settings → Build → Connect**, then choose **GitHub** and the `fitco-link` repo.
   - Branch: `main`
   - Build command: leave it empty
   - Deploy command: `npx wrangler deploy`

   Click **Save**. Cloudflare deploys right away.
4. **Check it.** Open https://fitco.jsho27.workers.dev. It should land on the Muse services page.
5. **Deploy the apps.** Only after step 4 works, deploy FitCo 1.5.1. That version's logo opens this link.

## Changing where it goes
Edit `DESTINATION` in `worker.js` in GitHub and commit. The short link stays the same.

Connected to the Cloudflare Worker `fitco` on Dec 14, 2026 — the Worker builds and deploys from this repo.
