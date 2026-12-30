# Wedding invitation

## 1. Google Sheet
1. Create a Sheet, then open Extensions > Apps Script and paste `apps-script/Code.gs`.
2. Project Settings > Script properties: add `RSVP_SECRET` (a long random string).
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
4. Approve the permissions and copy the `/exec` URL.

After editing the script, use Manage deployments > Edit > New version.

## 2. Run
    cp .env.example .env.local   # fill in the URL and the same secret
    npm install
    npm run dev

## 3. Customize
Edit `lib/wedding.ts` (names, date, venues). Photos go in `public/photos/` (hero.jpg, story.jpg, 1.jpg to 6.jpg). UI components are shadcn, in `components/ui`.

## 4. Deploy
Push to GitHub and import into your host. Set both env variables there.

## Limits
- Free Gmail accounts have a daily Apps Script email limit (about 100 recipients). Check current quotas.
- The same email submitting again updates its row, so anyone who knows a guest's email could change that reply.
- There is no rate limiting. Add it at your host (e.g. a Cloudflare rule on /api/rsvp) before sharing widely.
- Delete the sheet data when you no longer need it.
