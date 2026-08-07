# 🏨 BayView Luxury Resort

A premium luxury hotel management system built with Next.js, designed for a 5-star beach resort in Cox's Bazar, Bangladesh.

## 🌐 Live Links

- **GitHub:** [https://github.com/shoaibsanto/hotel-bayview](https://github.com/shoaibsanto/hotel-bayview)
- **Vercel:** *Deploy using instructions below*

## 🔐 Admin Credentials

| Field | Value |
|-------|-------|
| Email | `admin@bayview.com` |
| Password | `admin123` |
| Admin URL | `/admin/login` |

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/shoaibsanto/hotel-bayview.git
cd hotel-bayview

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env

# 4. Initialize database
npx prisma db push

# 5. Seed database
npx prisma db seed

# 6. Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📋 Environment Variables

```env
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

## 🏗️ Tech Stack

| Technology | Version |
|------------|---------|
| Next.js | 16.x |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| shadcn/ui | Latest |
| Prisma | 7.x |
| SQLite | Dev |
| Framer Motion | Latest |
| Lucide Icons | Latest |
| React Hook Form | Latest |
| Zod | Latest |

## 📁 Project Structure

```
hotel-bayview/
├── prisma/
│   ├── schema.prisma        # Database schema (8 models)
│   ├── seed.ts               # Seed data
│   └── dev.db                # SQLite database (dev)
├── src/
│   ├── app/
│   │   ├── page.tsx          # Home page
│   │   ├── about/            # About page
│   │   ├── rooms/            # Rooms listing + detail
│   │   ├── booking/          # Booking form
│   │   ├── gallery/          # Photo gallery
│   │   ├── facilities/       # Facilities overview
│   │   ├── restaurant/       # Restaurant page
│   │   ├── spa/              # Spa & wellness
│   │   ├── pool/             # Swimming pool
│   │   ├── conference/       # Conference hall
│   │   ├── offers/           # Special offers
│   │   ├── contact/          # Contact page
│   │   ├── faq/              # FAQ with search
│   │   ├── privacy-policy/   # Privacy policy
│   │   ├── terms/            # Terms & conditions
│   │   ├── admin/            # Admin panel
│   │   │   ├── page.tsx      # Dashboard
│   │   │   ├── bookings/     # Booking management
│   │   │   ├── rooms/        # Room management
│   │   │   ├── customers/    # Customer list
│   │   │   ├── messages/     # Contact messages
│   │   │   ├── settings/     # Hotel settings
│   │   │   └── login/        # Admin login
│   │   ├── api/              # API routes
│   │   ├── sitemap.ts        # Dynamic sitemap
│   │   └── robots.ts         # Robots.txt
│   ├── components/
│   │   ├── ui/               # shadcn/ui components (18+)
│   │   ├── JsonLd.tsx        # Structured data
│   │   ├── Navbar.tsx        # Navigation
│   │   ├── Footer.tsx        # Footer
│   │   ├── HeroSection.tsx   # Hero with animation
│   │   └── ... (15+ components)
│   └── lib/
│       ├── prisma.ts         # Prisma client
│       └── utils.ts          # Utility functions
├── package.json
├── tailwind.config.ts
└── next.config.ts
```

## 🗄️ Database Models

| Model | Description |
|-------|-------------|
| Admin | Admin users with authentication |
| Room | 6 luxury rooms with details |
| RoomImage | Room photos |
| Customer | Guest information |
| Booking | Reservation records |
| ContactMessage | Contact form submissions |
| Gallery | Photo gallery items |
| Setting | Hotel configuration |

## 🎨 Design Theme

- **Primary:** Deep Ocean Blue (`#0c4a6e`)
- **Secondary:** White
- **Accent:** Gold (`#d4a574`)
- **Background:** Very Light Gray (`#f8f9fa`)

## 📄 Pages (17 Public + 6 Admin)

### Public
- Home (Hero, Featured Rooms, Amenities, Testimonials, Map)
- About Us
- Rooms & Suites (6 rooms with details)
- Room Detail (with booking form)
- Gallery (lightbox)
- Facilities
- Restaurant (menu)
- Spa & Wellness
- Swimming Pool
- Conference Hall
- Special Offers
- Booking (with validation)
- Contact (with form + map)
- FAQ (with search)
- Privacy Policy
- Terms & Conditions
- 404 Not Found

### Admin
- Dashboard (stats + recent bookings)
- Bookings (list, status change, delete)
- Rooms (CRUD)
- Customers (list)
- Messages (inbox)
- Settings

## 🚢 Deployment

### GitHub
```bash
# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/hotel-bayview.git
git push -u origin main
```

### Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Vercel auto-detects Next.js — no config needed
4. Deploy!

Or via CLI:
```bash
npx vercel --prod
```

### Post-Deployment
1. Set environment variables in Vercel dashboard
2. Run database setup:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
3. For production, switch to PostgreSQL:
   - Update `prisma.config.ts` with PostgreSQL URL
   - Run `npx prisma db push`

## 🔍 SEO Features

- ✅ Dynamic metadata per page
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ JSON-LD structured data (Hotel, FAQ, Breadcrumb, Room)
- ✅ Dynamic sitemap.xml
- ✅ robots.txt
- ✅ Semantic HTML structure
- ✅ Image alt texts
- ✅ Mobile-first responsive

## ⚡ Performance

- Static page generation where possible
- Lazy loading images
- Optimized Unsplash images (WebP via Next.js Image)
- Minimal JavaScript bundle
- Server-side rendering for dynamic routes

## 📝 Future Improvements

- [ ] PostgreSQL migration for production
- [ ] NextAuth.js integration
- [ ] Image upload for admin
- [ ] Email notifications for bookings
- [ ] Payment gateway integration
- [ ] Multi-language support (Bengali)
- [ ] Analytics dashboard
- [ ] Blog section
- [ ] Loyalty program
- [ ] Mobile app (React Native)

## 📄 License

Private - BayView Luxury Resort © 2026
