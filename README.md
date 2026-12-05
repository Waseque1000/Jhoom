# Jhum Cultivation & Environmental Change in the Chittagong Hill Tracts

Thesis website (Department of Sociology, Dhaka College). The site is in Bengali first, with an English toggle.

## Research knowledge base

[`research/`](research/README.md) holds a sourced knowledge base on Rangamati, Bandarban and Khagrachhari. It has 17 chapters covering history, indigenous communities, religion, culture, jhum agriculture, geography, the three district profiles, society, politics, tourism, statistics, a comparative analysis, findings and a bibliography. There is also an audit of figures currently shown on the site ([`research/site-data-audit.md`](research/site-data-audit.md)).

- Each claim carries an evidence tag: **[Verified]**, **[Estimate]**, **[Disputed]**, **[Allegation]**, **[Unverified]** or **[Data gap]**. The conventions are in [`research/README.md`](research/README.md).
- The site renders these files at **`/research`**, with full-text search (`/research?q=kaptai`). Pages are generated at build time by `lib/research.js`, so editing a Markdown file and rebuilding is enough.
- To add a chapter, create `research/NN-topic.md` beginning with `# NN · Title`. It is listed and indexed automatically.

---

## Development (v0 template notes)

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_2DF0sQE6CN5YGxC5c7T4x0hYmJNm)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.
