# Survey Vista

Welcome to Survey Vista, a feature-rich survey application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). This platform enables users to create, participate in, and analyze surveys with ease. Pro-users can access advanced functionalities, and the admin dashboard provides comprehensive management tools.

## Features

### Homepage
- **Hero Section**: Overview banner, explore button, and background image.
- **Featured Surveys Section**: Displays the top 6 most voted surveys.
- **Latest Surveys Section**: Displays the 6 most recently created surveys.
- **How It Works Section**: Informative content matching the website theme.
- **FAQ**: Meaningful FAQs about the website and its features.

### Surveys Page (Public)
- Display all surveys with title, short description, and total votes.
- Filters for category and sorting by vote count.

### Survey Details Page (Public)
- Detailed survey information.
- Voting for logged-in users only.
- Submit button for survey completion.
- Commenting for pro-users.
- Visual survey results after voting or survey deadline.
- Option to report inappropriate surveys.

### Pricing Page (Public)
- Integrated payment system for pro-user membership.
- Navigation link for payment page.
- Role change to pro-user upon successful payment.

### User Authentication
- Email/password account creation.
- Social media authentication.

### Role Management
- User roles: user, surveyor, admin, pro-user.
- Default role for new users is user.

### Dashboards
1. **Surveyor Dashboard**
   - Survey creation with questions.
   - Survey update and management.
   - View individual survey responses.
2. **Admin Dashboard**
   - Manage users and roles.
   - Publish/unpublish surveys.
   - View all payments and survey responses.
3. **User Dashboard**
   - Participate in surveys.
   - View reported surveys.
   - Pro-user access to comments section.

### Additional Features
- JWT Authentication.
- Robust user management system.
- Admin dashboard with role management.

## Technologies Used
- **Frontend**: React, Vite, Tailwind CSS, TanStack Query
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: Backend-issued JWT, email/password, Google OAuth
- **Payment Integration**: Stripe

## Live Site
The production URL is assigned by Vercel after deployment.

## Deploying the Vite client to Vercel

1. Import this client repository in Vercel. Set the root directory to the folder containing `package.json`.
2. Select **Vite** as the framework preset (Vercel usually detects it automatically). Use `npm run build` as the build command and `dist` as the output directory.
3. Add the required variables listed in `.env.example` under **Project Settings → Environment Variables**. Add them for the environments where you will deploy, then redeploy after changing them. Vite embeds `VITE_*` values in the browser bundle, so do not put private credentials or server secrets in these variables.
4. Configure a Google OAuth web client. Add the Vercel deployment domain (and any custom domain) to its authorized JavaScript origins, then set the same client ID as `VITE_GOOGLE_CLIENT_ID` in this project and `GOOGLE_CLIENT_ID` on the API server.
5. Configure the separate API server's `CLIENT_ORIGINS` to allow the Vercel domain. Set `VITE_API_URL` to that server's public URL; this repository does not contain or deploy the backend.
6. Test the deployed site, including directly opening and refreshing nested routes such as `/dashboard` and `/survey/<id>`. `vercel.json` rewrites these paths to the Vite app entry point for React Router.

`VITE_API_URL` and `VITE_GOOGLE_CLIENT_ID` are needed for API and Google sign-in. The Stripe publishable key is required for payments; image uploads and AdSense need their corresponding values only if those features are enabled. Stripe secret keys, MongoDB credentials, the JWT signing secret, and the Google client secret belong only on the backend, never in this client or Vercel's `VITE_*` variables.

## Run locally

### Prerequisites
- Node.js 18 or later
- A MongoDB database
- Google OAuth web client ID (for Google sign-in)

### Installation
1. Install dependencies in both this client repository and the separate `survey-vista-server` repository using `npm install`.
2. Copy each repository's `.env.example` to `.env.local` (client) or `.env` (server) and fill in the values. Never commit either local environment file.
3. Start the backend with `npm run dev` from the server repository.
4. Start the client with `npm run dev` from this repository.

The client and server use separate Vercel projects. MongoDB remains hosted outside Vercel; Vercel hosts the frontend and the Express API, but it does not provide a database or identity provider.

## Existing account migration

Firebase passwords cannot be exported to this backend. Existing users can sign in with Google using the same verified email to keep the role already stored in MongoDB. Accounts that do not have a matching Google identity need to register again with a new password; do not copy Firebase password data into the new database.
