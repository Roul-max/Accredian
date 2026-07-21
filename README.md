# Accredian Enterprise - Landing Page

A modern, highly-responsive enterprise landing page built with Next.js 15, React 19, and Tailwind CSS. This project serves as an internship assignment submission for Accredian.

## 🚀 Features

- **Next.js 15 App Router**: Built using the latest Next.js paradigms.
- **Responsive Design**: Flawlessly adapts to desktop, laptop, tablet, and mobile screens.
- **Modern UI**: Polished interface with Framer Motion animations, Lucide icons, and Tailwind utility classes.
- **Lead Capture API**: Integrated mock API route (`POST /api/leads`) with form validation.
- **Component Architecture**: Highly reusable component structure with dedicated `components/ui` folder.
- **Type-Safe**: Developed completely in TypeScript with defined interfaces.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS (v4)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## 📁 Folder Structure

```
├── app/
│   ├── api/leads/route.ts    # Lead capture API endpoint
│   ├── globals.css           # Global Tailwind CSS
│   ├── layout.tsx            # Root layout and metadata
│   └── page.tsx              # Main landing page
├── components/
│   ├── CTA/                  # Lead capture section
│   ├── FAQ/                  # Accordion questions
│   ├── Features/             # Enterprise features
│   ├── Footer/               # Site footer
│   ├── Hero/                 # Main hero section
│   ├── Navbar/               # Sticky navigation
│   ├── Programs/             # Program offerings
│   ├── Testimonials/         # Client reviews
│   ├── TrustedCompanies/     # Partner logos
│   ├── WhyChooseUs/          # Value proposition
│   └── ui/                   # Reusable base components (Container, Badge, etc.)
├── lib/
│   └── data.ts               # Hardcoded data for sections
└── types/
    └── index.ts              # TypeScript interfaces
```

## 🔧 Installation & Running Locally

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd accredian-enterprise
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤖 AI Usage & Manual Improvements

This project was built with the assistance of an AI coding agent to quickly scaffold the application structure, generate boilerplate code, and implement standard UI patterns. 

**Final Production Review Enhancements (Tech Lead Polish):**
- Resolved React Hook warning (`react-hooks/set-state-in-effect`) in `use-mobile.ts`.
- Implemented **dynamic imports** in `app/page.tsx` for below-the-fold components to improve initial page load performance and reduce bundle size.
- Added comprehensive SEO metadata to `app/layout.tsx` including `metadataBase` and `twitter` card configurations.
- Fixed unescaped entities (quotes) across JSX components to comply with Next.js ESLint guidelines.
- Sanitized input fields in `/api/leads` by trimming trailing/leading whitespaces before validation.
- Overrode `NODE_ENV` in build script to resolve Next.js 15 prerendering consistency issues.

## 🚀 Deployment

This project is optimized for deployment on **Vercel**. 
Simply push to a GitHub repository and connect it to Vercel for automatic deployments. The build process uses `next build` and has zero warnings.

## 🔮 Future Improvements

- **Database Integration**: Connect the `/api/leads` endpoint to a real database (PostgreSQL/Supabase).
- **CMS Integration**: Connect `lib/data.ts` to Sanity or Contentful for dynamic content updates.
- **Analytics**: Add Google Analytics and Mixpanel for tracking lead conversions.
- **Dark Mode**: Add full dark mode support across all components.
- **i18n**: Internationalization support for global enterprise clients.
