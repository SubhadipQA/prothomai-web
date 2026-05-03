# ProthomAI Project Guide

This file explains the project in a friendly, practical way.

The goal is simple: if someone opens this repo for the first time, they should quickly understand:

- what each page does
- where each section lives
- where to edit text, images, forms, and blog content
- how insights work
- how metadata works
- which files are safe to edit for content changes

## 1. Project Overview

This is the main website for Prothom Analytica India.

It is built with Next.js App Router and contains:

- Homepage
- About page
- Contact page
- Insights listing page
- Insight detail pages
- Insight category pages
- Privacy, Terms, and Cookie pages
- Contact form
- Newsletter subscribe form

## 2. Folder Overview

### `app/`

This folder contains the actual routes.

- `app/page.js`
  Homepage. This is where the homepage section order is controlled.

- `app/about/page.js`
  About page.

- `app/contact/page.js`
  Contact page.

- `app/insights/page.js`
  Main insights/blog listing page.

- `app/insights/[slug]/page.js`
  Individual blog detail page.

- `app/insights/category/[slug]/page.js`
  Category archive page. Shows all posts for one category.

- `app/privacy/page.js`
  Privacy Policy.

- `app/terms/page.js`
  Terms of Service.

- `app/cookies/page.js`
  Cookie Policy.

- `app/api/contact/route.js`
  Backend handler for the contact form.

- `app/api/subscribe/route.js`
  Backend handler for newsletter subscriptions.

- `app/layout.js`
  Global layout and default site metadata.

- `app/globals.css`
  Global styles, shared button styles, utility classes, animations.

### `components/sections/`

This folder contains the reusable page sections.

- `Navbar.js`
  Main site navigation.

- `Hero.js`
  Homepage hero section.

- `Philosophy.js`
  Homepage philosophy section.

- `Problem.js`
  Homepage problem section.

- `Flowchart.js`
  Homepage flow/explainer section.

- `WhatWeBuild.js`
  Product explanation section on the homepage.

- `HowWeWork.js`
  Method/process section.

- `Insights.js`
  Homepage insights preview section.

- `Contact.js`
  Contact form section.

- `Footer.js`
  Footer plus newsletter subscription form.

- `LegalLayout.js`
  Shared layout wrapper used by privacy, terms, and cookie pages.

- `Products.js`
  Present in repo, but not currently used in `app/page.js`.

### `lib/`

- `lib/constants.js`
  Shared insight data used across the site.

### `public/`

Static files and images.

- `public/pai-logo.png`
  Main logo.

- `public/images/insights/`
  Blog cover images.

## 3. Homepage Structure

Homepage route:

- `app/page.js`

Current homepage section order:

1. `Navbar`
2. `Hero`
3. `Philosophy`
4. `Problem`
5. `Flowchart`
6. `WhatWeBuild`
7. `HowWeWork`
8. `Insights`
9. `Contact`
10. `Footer`

If you want to:

- remove a section
- reorder sections
- temporarily hide a section

do it in `app/page.js`.

## 4. Where to Edit Navbar Links

File:

- `components/sections/Navbar.js`

This file controls:

- desktop nav links
- mobile nav links
- contact CTA in navbar
- external YPark CTA

Current important behavior:

- homepage section links use paths like `/#contact` and `/#products`
- About uses `/about`
- Insights uses `/insights`

If a navbar link is not redirecting correctly, check this file first.

## 5. About Page

File:

- `app/about/page.js`

This file contains all About page sections in one route file.

If you need to change:

- About page heading
- story section
- company facts
- philosophy blocks
- vision CTA text

edit this file directly.

It also contains page-specific metadata near the top.

## 6. Contact Page and Contact Form

### Page route

- `app/contact/page.js`

This page only assembles:

- `Navbar`
- `Contact`
- `Footer`

### Contact form UI

- `components/sections/Contact.js`

This file controls:

- form fields
- inquiry type buttons
- validation messages
- submit loading and success state
- contact section text and design

Form fields currently include:

- name
- email
- phone
- inquiryType
- message

### Contact form backend

- `app/api/contact/route.js`

This file controls:

- request validation
- email sending via Resend
- notification email to your team
- auto-reply email to the sender

### Environment variables needed for contact form

- `RESEND_API_KEY`
- `CONTACT_EMAIL`

If the contact form stops working, check:

1. `components/sections/Contact.js`
2. `app/api/contact/route.js`
3. `.env.local`

## 7. Footer and Newsletter Subscribe Form

### Footer UI

- `components/sections/Footer.js`

This file controls:

- footer brand area
- footer links
- social links
- newsletter subscribe form UI
- success and error states for subscription

### Newsletter backend

- `app/api/subscribe/route.js`

This file controls:

- email validation
- internal notification email
- welcome email to subscriber

If you want to change newsletter text, button text, success message, or placeholder text, edit `components/sections/Footer.js`.

If you want to change who gets notified or how the email is sent, edit `app/api/subscribe/route.js`.

## 8. Insights System

The insights/blog system has 3 main layers:

1. shared data
2. listing pages
3. detail page content

### 8.1 Shared insight data

File:

- `lib/constants.js`

This is the first file to edit for blog cards and listings.

Each insight object currently contains:

- `slug`
- `title`
- `summary`
- `category`
- `categorySlug`
- `tags`
- `author`
- `readTime`
- `publishedAt`
- `cover`
- `featured`

This file is used by:

- homepage insights section
- insights listing page
- insight detail page
- insight category pages

### 8.2 Homepage insights preview

File:

- `components/sections/Insights.js`

This file controls:

- homepage insights section heading
- preview cards on homepage
- cover image display on homepage cards
- “All Insights” button

### 8.3 Main insights listing page

File:

- `app/insights/page.js`

This file controls:

- page metadata for `/insights`
- page heading
- category filter links shown near the top
- featured insights area
- regular insights grid

### 8.4 Insight category page

File:

- `app/insights/category/[slug]/page.js`

This file controls:

- category page metadata
- category page heading
- category archive list
- category-specific cards

### 8.5 Insight detail page

File:

- `app/insights/[slug]/page.js`

This file controls:

- detail page metadata using `generateMetadata`
- article hero
- article cover image in hero
- article body
- article tags display
- related posts section

Very important:

The full article text is currently not stored in `lib/constants.js`.
It is stored in the `articleContent` object inside `app/insights/[slug]/page.js`.

That means adding or editing a blog post usually requires changes in both files:

1. `lib/constants.js`
2. `app/insights/[slug]/page.js`

## 9. How to Add a New Insight Post

### Step 1: Add the summary data

Go to:

- `lib/constants.js`

Add a new object inside `insights`.

Fields to fill:

- `slug`
- `title`
- `summary`
- `category`
- `categorySlug`
- `tags`
- `author`
- `readTime`
- `publishedAt`
- `cover`
- `featured`

### Step 2: Add the full article content

Go to:

- `app/insights/[slug]/page.js`

Inside `articleContent`, add a new key using the same slug.

Example structure:

```js
"your-post-slug": {
  intro: "...",
  sections: [
    { heading: "...", body: "..." },
    { heading: "...", body: "..." },
  ],
  closing: "...",
}
```

If the slug in `lib/constants.js` and the slug key in `articleContent` do not match, the detail page will not show the correct article body.

## 10. How to Change Featured Images for Insights

### Image file location

- `public/images/insights/`

### Data location

- `lib/constants.js`

To change a featured image:

1. add or replace the image file inside `public/images/insights/`
2. update the `cover` value in the correct insight object

Example:

```js
cover: "/images/insights/new-cover-image.png"
```

Where the cover image is used:

- homepage insights preview cards
- insights listing page cards
- insight detail hero
- related posts section
- category pages

## 11. How Metadata Works

### Global default metadata

File:

- `app/layout.js`

This file controls default site SEO:

- default title
- title template
- default description
- keywords
- Open Graph default title
- Open Graph default description
- default OG image
- Twitter metadata
- robots settings

### Static page metadata

Some routes export `metadata` directly, for example:

- `app/about/page.js`
- `app/contact/page.js`
- `app/insights/page.js`
- `app/privacy/page.js`
- `app/terms/page.js`
- `app/cookies/page.js`

### Dynamic page metadata

Some routes use `generateMetadata`, for example:

- `app/insights/[slug]/page.js`
- `app/insights/category/[slug]/page.js`

## 12. How to Change Meta Title, Meta Description, OG Title, OG Description

### For a normal static page

Open the page file and update the exported `metadata` object.

Example:

```js
export const metadata = {
  title: "About",
  description: "About Prothom Analytica India",
};
```

### For an insight detail page

Open:

- `app/insights/[slug]/page.js`

Inside `generateMetadata`, the following are currently generated from the article object:

- `title`
- `description`
- `openGraph.title`
- `openGraph.description`
- `openGraph.images`

Right now, it uses:

- `article.title`
- `article.summary`
- `article.cover`

So if you want to change SEO for one blog post, the quickest place to change it is usually:

- `lib/constants.js`

because `title`, `summary`, and `cover` are reused by metadata.

If you want full custom SEO per article, you can extend `lib/constants.js` with fields such as:

- `metaTitle`
- `metaDescription`
- `ogTitle`
- `ogDescription`

and then read those inside `generateMetadata`.

## 13. Category Data

File:

- `lib/constants.js`

The `categories` array controls available insight categories.

If you add a new category, also make sure:

1. `categoryColors` is updated where needed
2. `categoryIcons` is updated where needed
3. at least one post uses the new `categorySlug`

Places where category colors/icons exist today:

- `components/sections/Insights.js`
- `app/insights/page.js`
- `app/insights/[slug]/page.js`
- `app/insights/category/[slug]/page.js`

## 14. Legal Pages

Pages:

- `app/privacy/page.js`
- `app/terms/page.js`
- `app/cookies/page.js`

Shared layout:

- `components/sections/LegalLayout.js`

Shared helper components in that file:

- `LegalLayout`
- `LegalSection`
- `LegalP`
- `LegalList`

If you need to update only the content of a legal page, edit the route file.

If you need to change the shared layout, sidebar links, page wrapper, or legal-page design, edit `components/sections/LegalLayout.js`.

## 15. Global Styling Notes

File:

- `app/globals.css`

This file controls many shared styles such as:

- `btn-primary`
- `btn-secondary`
- `btn-ghost`
- typography helpers
- spacing helpers
- reveal animation classes
- section labels and headings

Even though many components use inline styles, hover/background/button issues can still come from `app/globals.css`.

If a button suddenly looks wrong on hover, check this file.

## 16. Forms and Email Checklist

Before testing forms, make sure:

1. `.env.local` exists
2. `RESEND_API_KEY` is set
3. `CONTACT_EMAIL` is set
4. you restarted the dev server after changing env variables

## 17. Quick “Where Do I Edit This?” Reference

### Homepage hero text

- `components/sections/Hero.js`

### Problem section cards

- `components/sections/Problem.js`

### Product section

- `components/sections/WhatWeBuild.js`

### How we work section

- `components/sections/HowWeWork.js`

### Homepage insights preview

- `components/sections/Insights.js`

### Contact form section

- `components/sections/Contact.js`

### Footer newsletter

- `components/sections/Footer.js`

### Site-wide SEO defaults

- `app/layout.js`

### About page content

- `app/about/page.js`

### Contact page metadata/layout

- `app/contact/page.js`

### Insights list page

- `app/insights/page.js`

### One blog post summary, title, cover, category, tags

- `lib/constants.js`

### One blog post full article body

- `app/insights/[slug]/page.js`

### One blog category page

- `app/insights/category/[slug]/page.js`

### Contact email logic

- `app/api/contact/route.js`

### Subscribe email logic

- `app/api/subscribe/route.js`

## 18. Final Notes

- If you are changing blog data, always check both `lib/constants.js` and `app/insights/[slug]/page.js`.
- If a route page breaks with server-component event handler errors, remove inline event handlers from route files and shared server-only layouts.
- If a section link is broken from non-home pages, use full links like `/#contact` instead of only `#contact`.
- If something looks like a homepage section but is not visible, first check whether it is imported in `app/page.js`.

If someone reads this file once, they should know where to edit almost every important part of the project.