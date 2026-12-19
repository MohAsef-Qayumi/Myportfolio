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
- Add a project to `projects` with one or more categories. Include `repo` or `live` for public links. Projects without a `cover` appear under More projects.
- For a featured project, add a cover type to `Project` and a matching design in [project-art.tsx](src/components/project-art.tsx). The component uses static class names so Tailwind includes them in production.
- For a suite of apps, populate `apps` with names, summaries, source links and 16:9 screenshots in `public/projects`.
- [CardioSense comparisons](src/components/model-comparison.tsx) use the linked evaluation snapshot. Update the counts, denominators and source together when changing the evaluation set.
- The résumé lives in `public/resume.pdf`. The social preview is `public/preview.png` (1200 × 630).

The canvas in [point-cloud.tsx](src/components/point-cloud.tsx) draws a draggable trefoil knot. Rotation pauses offscreen and starts paused for visitors who prefer reduced motion.

## Contact form

`POST /api/contact` validates input and sends messages through [Resend](https://resend.com). Set `RESEND_API` (API key) and `EMAIL_REC` (recipient address) in the deployment environment or in an untracked `.env.local` for local testing. The public email link works without these variables.
