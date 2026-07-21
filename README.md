# Accredian Enterprise

A responsive partial clone of the Accredian Enterprise landing page, built with Next.js App Router and Tailwind CSS for an internship assignment submission.

## Live Preview

- Vercel deployment: `Add your deployed URL here`

## Repository

- GitHub: `Add your repository link here`

## Features Implemented

- Landing page with all core sections
- Sticky navigation and footer
- Fully responsive layout for mobile and desktop
- Reusable section and UI components
- Smooth anchor-based navigation between sections
- Lead capture form with API route validation
- Clean component structure with TypeScript

## Tech Stack

- Next.js 15
- React 19
- Tailwind CSS
- TypeScript
- Motion
- Lucide React

## Project Structure

```bash
app/
  api/leads/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  CTA/
  FAQ/
  Features/
  Footer/
  Hero/
  Navbar/
  Programs/
  Testimonials/
  TrustedCompanies/
  WhyChooseUs/
  ui/
lib/
  data.ts
types/
  index.ts
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open the app:

```bash
http://localhost:3000
```

4. Build for production:

```bash
npm run build
```

## Approach Taken

I rebuilt the page as a modular landing experience rather than a single large component. Each major section lives in its own component, and shared primitives like `Container`, `Badge`, and `SectionHeading` keep the UI consistent.

The page is structured around anchor navigation so the navbar can jump smoothly to the right sections. The lead capture area uses a Next.js API route to validate form input and simulate submission handling.

To keep the initial load lighter, below-the-fold sections are loaded dynamically in `app/page.tsx`.

## AI Usage

AI helped with:

- Scaffolding the initial app structure
- Drafting repetitive UI sections and reusable components
- Suggesting validation and form handling patterns
- Helping polish the README and assignment presentation

Manual improvements I made:

- Refined the layout and spacing for a cleaner visual hierarchy
- Reworked navigation so section links actually land correctly
- Fixed build portability issues for Windows and deployment
- Removed network-dependent Google font loading
- Verified the production build locally after fixes

## What I Would Improve With More Time

- Replace mock content with real Accredian data
- Persist lead submissions to a database instead of simulating storage
- Add analytics for conversion tracking
- Add more precise motion polish for key interactions
- Expand accessibility testing and keyboard navigation checks
- Add real destination pages for footer/company links

## Deployment Notes

- The project is ready to deploy on Vercel
- `npm run build` completes successfully
- If you use external assets in production, make sure they are allowed by your deployment environment

## Submission Checklist

- Live Vercel link
- GitHub repository link
- README completed
- AI usage explained
- Manual improvements documented
