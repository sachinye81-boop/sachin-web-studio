# Sachin Web Studio 2.0 — Setup Guide

## Included
- Light responsive landing page, services, process/portfolio section
- Supabase email/password sign-up and login (requires configuration)
- AI chat server function (requires Netlify + OpenAI API key)
- Contact form opens the visitor's email app

## 1. Supabase real login
1. Create a project at https://supabase.com/.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Open `app.js` and replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_PUBLIC_KEY`.
4. In Supabase Authentication settings, configure the Site URL and redirect URLs to your deployed website URL.
5. Never use the Supabase `service_role` key in browser code.

## 2. AI assistant
1. Create/sign in to an OpenAI API account and create an API key.
2. Deploy this project to Netlify (not GitHub Pages; GitHub Pages cannot run server functions).
3. In Netlify: Site configuration → Environment variables, add `OPENAI_API_KEY` with your secret key.
4. Redeploy the site. Do not put the OpenAI key in `app.js`, HTML, GitHub, or any public file.

## 3. Deploy with Netlify
Option A: Connect GitHub repository to Netlify and select the repository. Build command can be blank; publish directory is `.`.
Option B: Drag the extracted project folder into Netlify Drop at https://app.netlify.com/drop (for a quick test). For ongoing updates, connect the GitHub repository.

## 4. Update contact email
In `app.js`, replace `YOUR_BUSINESS_EMAIL@example.com` with an email address you control.

## 5. GitHub upload
1. Open your repository on GitHub.
2. Upload the extracted project files and folders (not the ZIP file).
3. Commit the changes.
4. GitHub Pages can host the static frontend, but the AI function requires Netlify. For one complete live deployment, use Netlify.

## Important
The website is a starter template. Configure Supabase, your own contact email, and Netlify environment variables before advertising it as fully operational. Test signup, login, contact and AI after deployment.
