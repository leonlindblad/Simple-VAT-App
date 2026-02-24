# Simple VAT App - Beta Launch Plan

## 1) Publish in one hour (Vercel)
1. Push this repo to GitHub.
2. In Vercel, create a new project from the repo.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable `VITE_FEEDBACK_WEBHOOK_URL`.
6. Deploy.

## 2) Feedback capture (required before inviting users)
1. Create a webhook in Make/Zapier/Supabase Edge Function.
2. Route payload to a table or sheet with columns:
   - createdAt
   - feedbackType
   - message
   - email
   - name
3. Set the webhook URL as `VITE_FEEDBACK_WEBHOOK_URL`.

## 3) Invite first users
1. Invite 5-10 VAT-registered freelancers/contractors.
2. Ask each user to complete:
   - onboarding
   - add 3 sales
   - add 3 expenses
   - check reports
3. Ask them to submit at least 1 piece of in-app feedback.

## 4) Weekly iteration loop
1. Every Monday: group feedback into `bugs`, `confusing UX`, `feature requests`.
2. Fix top 3 confusing UX items first.
3. Ship a release every Friday.
4. Track one north-star metric: "User can add first sale in under 60 seconds."

## 5) Next production upgrades
1. Supabase Auth + row-level security.
2. Persist all records in Supabase tables.
3. Stripe free trial + subscription enforcement.
4. Audit logging and GDPR data export endpoint.
