# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The real audience is people evaluating the project: recruiters, reviewers and other developers looking at a full-stack portfolio piece. Inside the story the store tells, the shopper is a YouTube creator buying help to grow a channel (thumbnails, SEO, editing, scripting and similar).

## Product Purpose

"YouTube E-com Services" is a portfolio / demo project, not a live business. It must read as a convincing, working store so that it shows off the full flow end to end: sign up, log in, browse and search services, view a service with its reviews, favourite it, add to cart, pay with Razorpay (test mode), then see purchases, order history and the unlocked video for each purchased item.

Success: a reviewer can click through every step without anything looking broken, unfinished or templated.

## Positioning

A storefront for YouTube growth services, built as a complete working e-commerce flow (auth, cart, real payment gateway in test mode, reviews, favourites, order history, dark/light mode, desktop app via Electron).

## Operating Context

- Runs locally: Vite client on `localhost:5173`, Express + MongoDB server on `localhost:3000`, optional Electron window.
- Payments use Razorpay test keys.
- Catalogue lives in MongoDB: 12 services in 9 categories (designing, production, SEO, editing, manager, scripting, analytics, promotions, digital marketing). Each has an image URL, title, description, key points, price and reviews.
- Displayed prices are 50% of the stored price ("50% OFF" coupon), plus 18% GST at checkout.
- Buying a service unlocks an embedded video for it on "My Purchase".

## Capabilities and Constraints

- Pages: login, signup, forgot/reset password (OTP by email), home/services list with category filter, sort and search, service detail with reviews, cart and checkout, my purchases, order history, favourites, profile (edit details), about, contact form, 404.
- Per-user dark/light mode, stored on the account.
- Stack is fixed: React 18 + Vite, Tailwind, with MUI, react-bootstrap and mdb-react-ui-kit components already in use.
- Product images are remote URLs from the database; there is no local asset library of service imagery.

## Brand Commitments

- Name: "YouTube E-com Services". Binding.
- YouTube-style red and the YouTube-style logo are a binding part of the identity.

## Evidence on Hand

- Real: the 12 catalogue entries and any reviews users have written, stored in MongoDB.
- None: there are no real customers, team, founding date, sales figures, awards or testimonials. Never invent them. The About page's old "founded 2010 / 50+ members / 100,000 customers / industry leader" timeline was template filler and must not return in any form.

## Product Principles

1. Every step of the purchase flow must look finished and trustworthy; a broken-looking step undermines the whole portfolio.
2. Honest content only: describe what the demo does, never fake traction.
3. Show the features, don't narrate them: reviewers should discover search, favourites, reviews, checkout and dark mode by using them.
4. Consistency across pages matters more than any single flashy page.
