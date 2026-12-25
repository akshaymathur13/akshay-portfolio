This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Contact form email

The contact form sends submissions through the `/api/contact` route using Gmail SMTP. Configure these environment variables for local development and in the production hosting environment:

- `GMAIL_USER`: the Gmail account that will send messages.
- `GMAIL_APP_PASSWORD`: a Google app password for that account. The route removes spaces automatically.
- `CONTACT_TO_EMAIL`: optional recipient; defaults to `akshaymathur2003@gmail.com`.

### Create a Gmail app password

1. Sign in to the Google account you want the contact form to send from.
2. Open [Google Account Security](https://myaccount.google.com/security) and turn on **2-Step Verification** if it is not already on.
3. Open [App passwords](https://myaccount.google.com/apppasswords), sign in again if prompted, and create one named `Portfolio contact form`.
4. Copy the 16-character password Google shows. It is displayed once; store it securely.

If **App passwords** is unavailable, the account may be managed by an organization or have a security setting that does not allow app passwords.

For local development, copy `.env.example` to `.env.local` and replace the example Gmail and app password with your values. In Vercel, open the project settings, add the same variables under **Environment Variables**, and select the environments you use. Redeploy after saving them. Never commit `.env.local` or share the app password.

## Social profile links

Set `NEXT_PUBLIC_GITHUB_URL` and `NEXT_PUBLIC_LINKEDIN_URL` in `.env.local` and in Vercel's **Environment Variables**. Use the full public profile URLs. The footer only shows each social button when its URL is configured. Redeploy after changing Vercel variables.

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
