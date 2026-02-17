
# Smart Bookmark App

A real-time bookmark manager that allows users to securely save, view, and delete personal bookmarks with Google authentication.

## Live Demo
[Link](https://mybookmark-psi.vercel.app/dashboard)


### Problems faced
1. After deploying to Vercel, Google OAuth redirected users to localhost.

***Solution:***
Configured the production Site URL and redirect URLs in Supabase Auth settings and explicitly passed a redirectTo parameter during login.

2. Database changes were not syncing across tabs.

***Solution:***
Added the bookmarks table to the supabase_realtime publication and verified Row Level Security policies allowed SELECT access for authenticated users.

3. Ensuring users could not access each other's bookmarks.

***Solution:***
Implemented Row Level Security policies using auth.uid() = user_id, enforcing authorization at the database layer rather than relying only on frontend checks.

4. Preventing unauthenticated users from accessing the dashboard.

***Solution:***
Added session checks and redirects using Supabase Auth to ensure only logged-in users can access protected routes.

## Tech Stack

- Next.js (App Router + TypeScript)
- Tailwind CSS
- Supabase (Auth, Postgres, Realtime)
- Vercel (Deployment)

## Features

- Google OAuth login
- Private bookmarks
- Real-time updates across tabs
- Add and delete bookmarks instantly
- Protected routes for authenticated users
- Fully deployed and production-ready

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/RScodes1/smart-bookmark.git
cd smart-bookmark
```

### Install dependencies
```bash
npm install
```

### Configure environment variables

Create a .env.local file:

NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

### Getting Started

First, run the development server:

```bash
npm run dev
```


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
