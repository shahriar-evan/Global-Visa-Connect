# Global Visa Connect — Website

Next.js + Firebase site for GVC Education Visa Consultancy.

- Public site: browse countries → see universities & tuition fees → apply
- Admin dashboard: manage countries, universities/fees, and view applications
- New applications are saved to Firestore and trigger an email notification

## 1. Firebase project setup

1. Go to https://console.firebase.google.com → create a project (e.g. `gvc-education`).
2. **Firestore Database** → Create database → start in production mode.
3. Paste the contents of `firestore.rules` into Firestore → Rules tab → Publish.
4. **Authentication** → Sign-in method → enable **Email/Password**.
5. **Authentication** → Users → Add user → create yourself (or your team) an admin
   login (email + password). There is no public sign-up page — only accounts
   you create here can log into `/admin/login`.
6. **Project settings → General → Your apps → Web app** → copy the config
   values into `.env.local` (see step 3 below).
7. **Project settings → Service accounts → Generate new private key** →
   downloads a JSON file. You'll need `project_id`, `client_email`, and
   `private_key` from it for server-side email sending.

## 2. Email setup (for new-application notifications)

Easiest option: a Gmail account with an **App Password**
(https://myaccount.google.com/apppasswords — requires 2-Step Verification
enabled on that Gmail account). You can also use any SMTP provider
(e.g. Resend, SendGrid SMTP, Zoho Mail).

## 3. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```
cp .env.example .env.local
```

- `NEXT_PUBLIC_FIREBASE_*` → from step 1.6
- `FIREBASE_ADMIN_*` → from step 1.7 (only needed if you later add
  server-side Firestore writes — currently unused but wired up for you)
- `SMTP_*` and `NOTIFY_EMAIL_TO` → from step 2

## 4. Install & run locally

```
npm install
npm run dev
```

Visit http://localhost:3000. Go to `/admin/login`, sign in with the user
you created, then add your first countries and universities from
`/admin/dashboard`.

## 5. Before going live

- Set `NEXT_PUBLIC_WHATSAPP` (digits only, country code first) and
  `NEXT_PUBLIC_CONTACT_EMAIL`. The WhatsApp links stay hidden until a number is set.
- To work without touching live data, run a Firestore emulator and set
  `NEXT_PUBLIC_FIRESTORE_EMULATOR=127.0.0.1:8080` in `.env.local`.
- Add your real logo: drop it into `/public/logo.png` and swap the "GVC"
  text badge in `Header.js` / `admin/login/page.js` for an `<Image>` if
  you'd like the actual logo mark instead of the text monogram.
- Add real countries/universities via `/admin/dashboard` (Malta, Lithuania,
  Greece, Spain, Hungary, USA, UK, Australia — matching your banner — is a
  good starting list).

## 6. Deploy

Push this folder to a GitHub repo, then import it in Vercel
(https://vercel.com/new) and add the same environment variables from
`.env.local` in Vercel's Project Settings → Environment Variables.

## How it's organized

```
src/
  app/
    page.js                 → homepage
    countries/page.js        → all countries
    countries/[slug]/page.js → one country's universities + fees
    apply/page.js            → student application form
    admin/login/page.js      → admin sign in
    admin/dashboard/*         → admin CRUD (countries, universities, applications)
    api/apply/route.js       → sends the email notification on new applications
  components/                → shared UI (Header, Footer, cards, form, table)
  lib/firebase.js            → Firebase client SDK
  lib/firebaseAdmin.js       → Firebase Admin SDK (server-only)
  context/AuthContext.js     → admin auth state
```

## Design notes

Navy (`#0B1830`) + gold (`#D4AF37`) matches your existing GVC logo and
banner. Country/university listings use a "boarding pass" card style
(dashed tear-line, stub) as a nod to the travel/visa theme. Headings use
Fraunces (serif), body text uses Manrope, and fee tables use IBM Plex Mono
for that document/ticket feel.
