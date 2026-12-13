# Moucham Bhattacharya, portfolio

My personal site: projects, research, experience and a contact form.

Live at **https://moucham.vercel.app**

Built with Next.js 16, React 19, Tailwind CSS 4 and Motion. The hero portrait is
drawn on a canvas as dots sampled from a photo, and the contact form sends mail
through a server action and the Resend API.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your RESEND_API_KEY
npm run dev
```

Open http://localhost:3000.

## Content

All text lives in `src/content/site.ts`. Replace `public/portrait.jpg` to change the portrait.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | Sends form messages by email |
| `CONTACT_TO_EMAIL` | No | Where messages go (defaults to the email in `site.ts`) |
| `CONTACT_FROM_EMAIL` | No | Sender on a domain verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | No | Public URL (defaults to https://moucham.vercel.app on Vercel) |
