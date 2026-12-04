# OdelCash

A Next.js project with Clerk authentication and a custom UI component library.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- **Next.js** — React framework with App Router
- **Clerk** — Authentication and user management
- **Tailwind CSS** — Styling
- **Lucide React** — Icons

## Project Structure

- `app/layout.tsx` — Root layout with `ClerkProvider`, navigation, and sign-in/sign-up buttons
- `app/page.tsx` — Homepage
- `app/user-dropdown.tsx` — Client component showing the signed-in user dropdown
- `middleware.tsx` — Clerk middleware protecting routes
- `components/ui/button.tsx` — Button component with variants (default, outline, secondary, ghost, destructive, link)
- `components/ui/card.tsx` — Card component (Card, CardHeader, CardTitle, CardDescription, CardFooter, CardAction, CardContent)
- `components/ui/breadcrumb.tsx` — Breadcrumb navigation component

## Authentication

This project uses Clerk for authentication. Navigation shows Sign In / Sign Up when signed out, and a UserDropdown when signed in.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).