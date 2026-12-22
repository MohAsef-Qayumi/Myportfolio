# Mohammad Asef Qayumi · Portfolio

[www.mohammadasef.tech](https://www.mohammadasef.tech) showcases AI/ML and full-stack projects. Built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Local development

```bash
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Use `npm start` to preview the production build.

## Updating the portfolio

- Edit the introduction, profile links, work history, education, projects and skills in [src/data/profile.ts](src/data/profile.ts).
- Add a project to `projects` with one or more categories. Include `repo` or `live` for public links. Set `featured: true` and add a 16:10 screenshot under `images.web` to show it as a full row. Other projects appear under More projects.
- For a suite of apps, populate `apps` with names, summaries, source links and 16:9 screenshots in `public/projects`.
- [CardioSense results](src/data/cardiosense.ts), shown in the hero and the case study, use the linked evaluation snapshot. Update the counts, denominators and source together when changing the evaluation set.
- Edit the CV in [src/data/resume.ts](src/data/resume.ts) and check it at `/resume`. With the site running, `npm run resume` prints it to `public/resume.pdf`. It must fit one A4 page.
- The social preview is `public/preview.png` (1200 × 630).

## Contact form

`POST /api/contact` validates input and sends messages through [Resend](https://resend.com). Set `RESEND_API` (API key) and `EMAIL_REC` (recipient address) in the deployment environment or in an untracked `.env.local` for local testing. The public email link works without these variables.
