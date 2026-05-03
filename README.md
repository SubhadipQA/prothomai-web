# Prothom Analytica India Website

Marketing website and insights platform for Prothom Analytica India, built with Next.js App Router.

The site includes:

- homepage sections for the company and product story
- About page
- Contact page with working contact form
- Insights listing page
- Insight detail pages
- Insight category pages
- legal pages: Privacy, Terms, Cookie Policy
- newsletter subscription flow in the footer

## Tech Stack

- Next.js 16
- React 19
- App Router
- Tailwind package installed, but most UI is currently built with inline styles plus `app/globals.css`
- Resend for contact and newsletter emails

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file.

3. Add the required environment variables:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`

## Project Structure

```text
app/
	page.js                     Homepage
	about/page.js               About page
	contact/page.js             Contact page
	insights/page.js            Insights listing page
	insights/[slug]/page.js     Insight detail page
	insights/category/[slug]/page.js   Insight category page
	privacy/page.js             Privacy policy
	terms/page.js               Terms page
	cookies/page.js             Cookie policy
	api/contact/route.js        Contact form API
	api/subscribe/route.js      Newsletter subscribe API
	layout.js                   Global metadata and root layout
	globals.css                 Global styles and button classes

components/sections/
	Navbar.js
	Hero.js
	Philosophy.js
	Problem.js
	Flowchart.js
	WhatWeBuild.js
	HowWeWork.js
	Insights.js
	Contact.js
	Footer.js
	LegalLayout.js

lib/
	constants.js                Shared insights, categories, tags data

public/
	pai-logo.png
	images/insights/            Insight cover images
```

## Main Edit Locations

- Homepage section order: `app/page.js`
- Navbar links: `components/sections/Navbar.js`
- Homepage contact form UI: `components/sections/Contact.js`
- Contact API email logic: `app/api/contact/route.js`
- Footer newsletter UI: `components/sections/Footer.js`
- Newsletter API logic: `app/api/subscribe/route.js`
- Insights list data: `lib/constants.js`
- Insight detail content: `app/insights/[slug]/page.js`
- Global SEO defaults: `app/layout.js`
- Page-specific SEO: each route file's `metadata` or `generateMetadata`

## Insights Content Flow

Insights are controlled in two places:

1. `lib/constants.js`
	 This controls the summary-level data used across cards and lists:
	 - slug
	 - title
	 - summary
	 - category
	 - categorySlug
	 - tags
	 - author
	 - readTime
	 - publishedAt
	 - cover
	 - featured

2. `app/insights/[slug]/page.js`
	 This controls the full article body in the `articleContent` object:
	 - intro
	 - sections
	 - closing

If you add a new blog post, update both files.

## Featured Images

Insight cover images are stored in:

```text
public/images/insights/
```

Then the image path is assigned from `lib/constants.js` using the `cover` field, for example:

```js
cover: "/images/insights/your-image-name.png"
```

## SEO and Metadata

- Site-wide default metadata: `app/layout.js`
- About page metadata: `app/about/page.js`
- Contact page metadata: `app/contact/page.js`
- Insights listing metadata: `app/insights/page.js`
- Category page metadata: `app/insights/category/[slug]/page.js`
- Detail page metadata: `app/insights/[slug]/page.js`

The detail page currently generates:

- page title
- page description
- Open Graph title
- Open Graph description
- Open Graph image from `article.cover`

## Forms

There are two active form flows:

1. Contact form
	 - UI: `components/sections/Contact.js`
	 - API: `app/api/contact/route.js`

2. Newsletter subscribe form
	 - UI: `components/sections/Footer.js`
	 - API: `app/api/subscribe/route.js`

Both currently use Resend.

## Detailed Documentation

For a full editor-friendly guide on:

- what each page does
- which file controls which section
- how to edit blogs and insights
- how to change cover images
- how metadata and Open Graph fields work
- how forms and APIs are connected

read:

- `PROJECT_GUIDE.md`

## Notes

- `components/sections/Products.js` exists in the repo but is not currently used by `app/page.js`.
- This project relies heavily on inline styles. When editing UI, check both the component file and `app/globals.css`.
- Next.js 16 route params are async in dynamic pages, so keep the current `await params` pattern when editing dynamic routes.
