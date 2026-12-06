# Shakib Al Hasan · Portfolio

Personal portfolio of Shakib Al Hasan, M.Sc. Data Science and Artificial Intelligence student at Universität Hamburg.

**Live:** https://shakibalhasan.vercel.app

## Contents

| Section | What it shows |
|---|---|
| Hero | Short intro, CV download, contact links |
| Education | Universität Hamburg, NWPU, Sichuan University, HSC, SSC |
| Experience | Warehouse shift supervisor (Hamburg), research assistant (CIIS Lab, SCU), data engineering intern (Suncaper) |
| Publications | IRDNet (IEEE ICKG 2025), credit scoring paper (under review) |
| Projects | Three case studies (Yelp big data, IRDNet, bachelor thesis) and three smaller projects |
| Skills | Languages, ML, big data, databases, analytics, tools |
| Awards & Activities | Scholarships, activities, languages, certification |
| Beyond the Code | Interests |
| Contact | Email, phone, LinkedIn, social links |

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router, the page is prerendered as static HTML), React 19, TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide](https://lucide.dev/) icons
- `next-themes` for light and dark mode
- Hosted on [Vercel](https://vercel.com/) with Vercel Analytics; every push to `main` deploys

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, theme provider
│   ├── page.tsx              # section order
│   ├── opengraph-image.tsx   # link preview image
│   ├── robots.ts, sitemap.ts
│   └── globals.css
└── components/
    ├── layout/               # Navbar, Footer
    └── sections/             # one file per section, content is inline data
public/
├── images/                   # profile photo, university logos, projects/
└── resume/CV_Shakib_Al_Hasan.pdf
```

To change content, edit the data array at the top of the matching file in `src/components/sections/`.

## Run locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Quality

Lighthouse on the production build (December 2026): accessibility 100, SEO 100, best practices 96, performance 99 on desktop and 72 on mobile.

## License

MIT. The site started from an open-source template by Arijit Samal; see [LICENSE](LICENSE).
