# Accredian Enterprise

A responsive partial clone of the Accredian Enterprise website, built with Next.js App Router and Tailwind CSS for a frontend assignment submission.

## Live Demo

- Vercel: https://accredians.vercel.app/

## Repository

- GitHub: Add your GitHub repository URL here

## Project Overview

This project recreates the core experience of the Accredian Enterprise landing page with a focus on clean structure, reusable components, and responsive behavior across mobile and desktop screens.

The implementation includes:

- A polished landing page with all major sections
- Sticky navigation and footer
- Smooth section-based navigation
- A reusable component-driven architecture
- A lead capture form powered by a Next.js API route

## Features

- Responsive hero section with strong visual hierarchy
- Programs, features, testimonials, FAQ, and CTA sections
- Mobile-friendly navigation menu
- Section anchors that work across routes
- API-backed lead submission form with validation
- Clean UI built with Tailwind CSS
- TypeScript-based component structure

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Motion
- Lucide React

## Folder Structure

```bash
app/
  api/leads/route.ts
  contact-sales/page.tsx
  login/page.tsx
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

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the application:

```bash
http://localhost:3000
```

5. Create a production build:

```bash
npm run build
```

## API Integration

The lead capture form in the CTA section submits data to:

```bash
/api/leads
```

The API route validates required fields, checks email and phone format, and returns a structured success or error response.

## Approach

The site was rebuilt as a modular landing page instead of a single large component. Each section lives in its own component, which keeps the codebase easier to read, update, and reuse.

The layout uses anchor-based navigation so users can jump quickly to the major sections of the page. The CTA form was connected to a dedicated Next.js API route to demonstrate basic backend interaction and validation.

To improve performance and keep the initial page load light, below-the-fold sections are dynamically imported in the home page.

## AI Usage

AI tools were used during development to:

- Scaffold the initial app structure
- Speed up repetitive section and component creation
- Suggest form validation and API route patterns
- Improve README clarity and submission formatting

Manual improvements included:

- Refining spacing, typography, and visual hierarchy
- Fixing navigation so section links work from every page
- Cleaning up route behavior and responsiveness
- Verifying production build stability
- Polishing the final submission documentation

## Bonus Work

- Lead capture form implemented
- API route added for form submission and validation

## Future Improvements

If more time were available, I would:

- Persist lead submissions to a real database
- Add analytics for conversion tracking
- Expand accessibility testing
- Add more polished motion and micro-interactions
- Replace placeholder content with final branded content

## Deployment Notes

- Live deployment is available on Vercel
- The project builds successfully with `npm run build`
- Recommended deployment platform: Vercel

## Submission Checklist

- Live Vercel link added
- GitHub repository link added
- README completed
- AI usage documented
- Assignment submitted through the form
