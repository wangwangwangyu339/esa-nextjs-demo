# ESA Next.js Demo

Minimal Next.js demo deployed on Aliyun ESA Pages (边缘安全加速 / Pages).

- Static home page (served from ESA edge cache)
- `/api/time` route runs as an **Edge Function** on V8 Isolate

## Local Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run typecheck    # tsc --noEmit
```

## ESA Pages Deployment

The repo already includes `esa.jsonc`. To deploy:

1. Push to GitHub: `git push origin main`
2. Open [ESA Console](https://esa.console.aliyun.com/) → **边缘计算** → **函数和 Pages** → **创建应用**
3. Choose **从 GitHub 导入** → select `wangwangwangyu339/esa-nextjs-demo`
4. Confirm build settings (ESA will read `esa.jsonc`):
   - Install: `npm install`
   - Build: `next build`
   - Output: `.next`
5. Wait for first build → ESA assigns `*.esa.pages.dev` preview URL

### Verify after deploy

```bash
curl https://<your-domain>.esa.pages.dev/
curl https://<your-domain>.esa.pages.dev/api/time
```

Expected `/api/time` response:

```json
{
  "now": "2026-07-17T...",
  "runtime": "edge",
  "message": "Hello from Aliyun ESA Edge!"
}
```

## Notes

- `app/api/time/route.ts` declares `export const runtime = "edge"` so the
  build emits an edge-compatible bundle.
- If ESA rejects any `esa.jsonc` field on first deploy, adjust field names to
  match the current ESA schema — the field set in this repo reflects the
  docs as of 2026-07.