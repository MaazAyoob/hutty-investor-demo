# Hutty 2.0 — Standalone Vercel Investor Demo Deployment Guide (Option A)

This guide configures the historical October 29 **Hutty 2.0** application (including its full 8-step calculator, 3D massing preview, and client-side PDF generation) as an isolated, frontend-only investor demonstration website on Vercel.

---

## 1. Safety & Isolation Guarantees

- **Zero Production Backend Calls**: When `VITE_INVESTOR_DEMO=true`, `src/config/api.ts` disables all remote backend origins and ignores `hutty-api-st46.onrender.com` / `hutty-api.onrender.com`.
- **Zero Real Payments**: Cashfree (`sdk.cashfree.com`) and Razorpay checkout SDKs are never loaded. Report unlocks and consultation bookings run an explicit **DEMO** simulation at `₹0` charge.
- **Zero Production Database Access**: Customer account dashboards, sample projects, simulated orders, and consultation history run entirely on local browser storage (`src/config/demoMode.ts`).
- **Admin Portal Disabled**: `/admin` displays a security notice and rejects authentication in Investor Demo mode.
- **Search Engine Exclusion**: `index.html`, `SEO.tsx`, `public/robots.txt`, and `vercel.json` (`X-Robots-Tag`) enforce `noindex, nofollow`.

---

## 2. Exact Vercel Project Settings

Create a **new, separate** Vercel project connected to this repository:

| Setting | Value |
|---|---|
| **Root Directory** | `.` (Repository Root — do **not** use `server/`) |
| **Framework Preset** | `Vite` |
| **Install Command** | `npm ci` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Node.js Version** | `20.x` |

SPA client-side routing (`/calculator`, `/planner`, `/dashboard`, `/report`, `/pricing`, `/consult`, `/account`, etc.) is configured in `vercel.json`.

---

## 3. Vercel Environment Variables

Add the following under **Project Settings → Environment Variables** (for Production, Preview, and Development):

| Variable | Value | Purpose |
|---|---|---|
| `VITE_INVESTOR_DEMO` | `true` | Enables isolated Investor Demo mode |
| `VITE_API_BASE_URL` | *(leave empty)* | Ensures no external backend URL is configured |
| `VITE_DEVELOPMENT_FULL_PDF_TESTING` | `false` | Keeps dev-only testing bar disabled in production |

*(These values also match `.env.production` as defense-in-depth.)*

---

## 4. Verification After Deployment

1. Open `/calculator` and step through all 8 stages (`Your Plot` → `Detailed BOQ`).
2. Verify 3D preview updates live and Open Browser DevTools → **Network** tab: confirm zero requests to `hutty-api-st46.onrender.com`, `sdk.cashfree.com`, or `razorpay.com`.
3. Open `/account` or `/dashboard` and verify automatic demo homeowner session (`Priya Sharma (Demo)`) with sample projects.
4. Trigger a simulated report unlock (`₹0` Demo) and verify client-side PDF download works.
5. Visit `/consult` and simulate a consultation booking (`DEMO-HT-CON-...`).
6. Visit `/admin` and verify the Admin Portal is disabled.
7. Inspect page headers/DOM for `X-Robots-Tag: noindex, nofollow` and `<meta name="robots" content="noindex, nofollow" />`.
