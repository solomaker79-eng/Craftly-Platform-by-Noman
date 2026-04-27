# Craftly Internet — Full-Stack Platform

A social media platform for Bangladeshi developers, powered by Craftly Robot. Built with Next.js, Prisma, and SQLite.

## Tech Stack

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS
- **Backend:** Next.js Server Actions + Route Handlers
- **Database:** SQLite via Prisma ORM v7 + better-sqlite3 adapter
- **Auth:** NextAuth.js v5 (credentials provider)

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed demo data
npx tsx prisma/seed.ts

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo Account

- **Email:** alif@craftly.io
- **Password:** demo1234

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login, Register pages
│   ├── (main)/          # Feed, Explore, Profile, etc.
│   ├── actions/         # Server Actions (auth, post)
│   └── api/auth/        # NextAuth route handler
├── components/          # Reusable UI components
├── lib/                 # Auth config, DB client, schemas
└── generated/prisma/    # Auto-generated Prisma client
prisma/
├── schema.prisma        # Database schema
├── migrations/          # Migration history
└── seed.ts              # Demo data seeder
```

## Pages

| Route | Description |
|---|---|
| `/` | Social feed with posts |
| `/login` | Login with email/password |
| `/register` | Create new account |
| `/profile` | User profile |
| `/explore` | Developer directory (coming soon) |
| `/apps` | App showcase (coming soon) |
| `/messages` | Messaging (coming soon) |
| `/notifications` | Notifications (coming soon) |
| `/settings` | User settings + sign out |

## Roadmap

- [x] Phase 1: Foundation (Auth, Layout, Feed)
- [ ] Phase 2: Posts & Profile (CRUD, image upload)
- [ ] Phase 3: Social (Like, Comment, Follow)
- [ ] Phase 4: Explore & Search
- [ ] Phase 5: Real-time Messaging
- [ ] Phase 6: Notifications
- [ ] Phase 7: App Showcase & Portfolio
- [ ] Phase 8: Settings & Admin
- [ ] Phase 9: Deployment

---

© 2026 Craftly Internet. From Bangladesh for the World.
