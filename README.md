# Lavande

Wedding website for the Lavande celebration.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## RSVP email notifications on Netlify

The RSVP form is submitted directly to Netlify Forms, which stores the responses and can send email notifications. It does not require a Supabase project, custom domain, or email API key.

After deploying, enable form detection in the Netlify site’s **Forms** settings and redeploy. Then add an email notification for the `confirmacion-boda` form to `ouiamorestudio@gmail.com` and confirm that address if Netlify asks. The static form declaration used for deploy-time detection is in `public/netlify-forms.html`.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
