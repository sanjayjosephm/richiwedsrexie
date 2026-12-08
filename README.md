# Richie weds Rexie 💍

A minimal, floral wedding invitation website with RSVP, a moderated blessings wall and a family admin portal. Built with Next.js, Supabase and Vercel.

**Live:** [richiwedsrexie.vercel.app](https://richiwedsrexie.vercel.app) (groom's invitation) · [rexiewedsrichie.vercel.app](https://rexiewedsrichie.vercel.app) (bride's invitation)

| Groom's invitation | Bride's invitation |
|---|---|
| ![Groom's invitation preview](docs/preview-groom.png) | ![Bride's invitation preview](docs/preview-bride.png) |

## Features

- **Envelope opening:** guests land on a sealed envelope with a gold crest, which opens into the invitation.
- **Two invitations from one codebase:** the groom's and the bride's families each get their own link. Names, family order, verse, celebrants and contacts follow that side.
- **Live countdown** to the ceremony.
- **Event cards** for every function, each with "Add to Google Calendar" and an `.ics` download.
- **Custom venue maps:** tinted, arch-shaped Google Maps previews that open a full map with Directions and Copy address.
- **RSVP by headcount:** guests choose Attending, Not attending or Maybe for each event. Their phone number is the key, so they can update their reply later.
- **Blessings wall:** guests leave wishes, and they appear only after the family approves them.
- **Admin portal (`/admin`):** behind a passcode. Shows headcounts per event, replies from both sides, approves or hides blessings, exports to CSV, and has one-tap WhatsApp reminders.
- **WhatsApp and social previews:** a share image is generated for each side.
- **Gentle falling petals,** turned off automatically for visitors who prefer reduced motion.
- Responsive, accessible and fast, with no client-side database keys beyond the public publishable key.

## Tech stack

| Layer | Tool |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router, TypeScript) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev) |
| Fonts | Cormorant Garamond, Pinyon Script, Jost (via `next/font`) |
| Database | [Supabase](https://supabase.com) Postgres |
| Hosting | [Vercel](https://vercel.com) |

## How it's put together

```
src/
├── lib/wedding.ts        ← all wedding content: names, events, venues, verses, contacts
├── components/           ← Envelope, Hero, Events, VenueMap, Rsvp, Wishes, FallingPetals, …
├── app/
│   ├── page.tsx          ← groom's invitation
│   ├── bride/page.tsx    ← bride's invitation
│   ├── admin/            ← family admin portal
│   └── api/              ← rsvp, wishes, calendar (.ics), admin CSV export
└── middleware.ts         ← serves /bride at the bride's domain root
supabase/
├── migrations/           ← database schema
└── seed-admin.sql        ← sets the admin passcode
```

### Security model

- Row-level security is on for every table. The browser can only read events and **approved** blessings.
- All writes go through `SECURITY DEFINER` Postgres functions (`submit_rsvp`, `submit_wish`) that validate input.
- Admin functions check a passcode against a **bcrypt hash** stored in a private schema the public API can't reach. The plain passcode lives only in a server environment variable.
- The admin session is an httpOnly cookie that holds a derived token, compared in constant time.
- The CSV export guards against spreadsheet formula injection.

## Use it for your own wedding

1. **Fork or clone** this repo.

   ```bash
   git clone https://github.com/<your-username>/richiwedsrexie.git
   cd richiwedsrexie
   npm install
   ```

2. **Create a Supabase project.** Run the files in `supabase/migrations/` in order in the SQL editor, or use `supabase db push`. Then edit the passcode in `supabase/seed-admin.sql` and run it.

3. **Add your environment variables.**

   ```bash
   cp .env.example .env.local
   ```

   Fill in your Supabase URL and publishable key, and set `ADMIN_SECRET` to the same passcode you used in step 2.

4. **Make it yours.** Edit `src/lib/wedding.ts` with your names, events, venues (a Google Maps link or coordinates), verses and contacts. Replace `public/crest.webp` with your own monogram. If you change event slugs, update the `events` rows in the database too.

5. **Run it locally.**

   ```bash
   npm run dev
   ```

   Open http://localhost:3000. The bride's version is at `/bride` and the admin portal at `/admin`.

6. **Deploy to Vercel.** Import the repo, add the same three environment variables, and deploy. To give each family its own link, add a second domain to the project and update the host check in `src/middleware.ts` and the bride `url` in `src/lib/wedding.ts`.

## License

The code is released under the [MIT License](LICENSE). The names, photos, crest and wedding details belong to the couple and their families. Please swap in your own before publishing.

---

Made with love for Richie & Rexie · 31 January 2027 · Chennai
