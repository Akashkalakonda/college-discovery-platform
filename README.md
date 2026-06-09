# 🎓 College Discovery Platform

A production-ready full-stack college discovery and decision-making platform built with **Next.js 15**, **TypeScript**, **Prisma**, **PostgreSQL**, and **Auth.js**.

The platform helps students discover colleges, compare options, save favorites, and receive personalized recommendations through an intelligent predictor system.

**Live Demo:** [Add Vercel URL]
**GitHub Repository:** [Add GitHub URL]

---

## 🚀 Features

### 🔍 College Search & Discovery

* Search colleges by name
* Filter by state, rating, and fees
* Sort by rating, fees, and name
* Server-side pagination
* URL-driven search state for shareable links

### 🏫 College Detail Pages

Each college includes:

* Overview and description
* Courses offered
* Placement statistics
* Student reviews
* Official website links
* Related college recommendations

### ⚖️ Compare Colleges

Compare up to 3 colleges side-by-side based on:

* Fees
* Ratings
* Placements
* Location
* Available courses

Comparison state is URL-driven and fully shareable.

### 🎯 College Predictor

Students can receive recommended colleges based on:

* Budget
* Rating preferences
* Placement expectations
* Location preferences

Results are ranked using a custom match-scoring algorithm.

### ❤️ Saved Colleges

Authenticated users can:

* Sign in with Google
* Save favorite colleges
* Manage saved colleges
* Access bookmarks across sessions

### 🔐 Authentication

* Google OAuth
* Database-backed sessions
* Protected routes
* Secure server-side authorization checks

### 📱 Responsive Experience

* Mobile-friendly navigation
* Responsive layouts
* Accessible UI components
* Dark mode support

---

## 🏗️ Tech Stack

### Frontend

* Next.js 15 (App Router)
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

### Backend

* Next.js Server Actions
* Auth.js v5
* Prisma ORM
* Zod Validation

### Database

* PostgreSQL
* Neon Database

### Deployment

* Vercel

---

## 📂 Architecture Highlights

### Server Components First

The application uses React Server Components wherever possible to reduce client-side JavaScript and improve performance.

### URL-Driven State

Filters, sorting, pagination, and comparison selections are encoded in the URL, enabling:

* Shareable links
* Browser history support
* Deep linking
* Bookmarkable searches

### Type-Safe Database Access

Prisma provides:

* Type-safe queries
* Database migrations
* Relational modeling
* Schema-driven development

### Robust Validation

All incoming search parameters and user inputs are validated using Zod.

Malformed URLs never crash the application and gracefully fall back to safe defaults.

### Authentication Security

* HTTP-only session cookies
* Server-side route protection
* Auth checks on all mutations
* Google OAuth integration

---

## 📊 Database Schema

Core entities:

* User
* Session
* Account
* College
* Course
* Review
* SavedCollege

Relationships are managed through Prisma and PostgreSQL.

---

## 🛡️ Reliability & Production Features

* Error boundaries
* Loading states
* Custom 404 page
* Custom authentication error page
* Security headers
* Dynamic sitemap generation
* Robots.txt configuration
* Open Graph metadata
* Twitter card metadata
* SEO-friendly routing

---

## ⚡ Local Development

### Prerequisites

* Node.js 18+
* PostgreSQL (or Neon account)
* Google OAuth credentials

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd college-discovery-platform
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```bash
cp .env.example .env
```

Generate Auth.js secret:

```bash
npx auth secret
```

Generate Prisma Client:

```bash
npm run prisma:generate
```

Run migrations:

```bash
npm run prisma:migrate
```

Seed database:

```bash
npm run db:seed
```

Start development server:

```bash
npm run dev
```

Application runs at:

```text
http://localhost:3000
```

---

## 🗄️ Database Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run db:seed
npm run db:reset
npm run db:studio
```

---

## 🌐 Environment Variables

Required variables:

```env
DATABASE_URL=
DIRECT_URL=

AUTH_SECRET=

AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

AUTH_URL=
NEXT_PUBLIC_APP_URL=
```

---

## 📈 Future Enhancements

Potential future additions:

* College discussion forums
* Admission predictor using ML models
* Email notifications
* Advanced ranking systems
* Personalized dashboards
* Multi-provider authentication

---

## 👨‍💻 Author

**Akash Kalakonda**

B.Tech – Artificial Intelligence & Machine Learning

Passionate about Full-Stack Development, Data Science, AI Systems, and Building Production-Ready Applications.

---

## 📄 License

This project was developed as part of a Full Stack Engineering internship assessment and portfolio project.
