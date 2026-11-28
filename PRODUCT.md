# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: buyers evaluating Traflinq.** Facilities, HR and daily transport-operations leads (the site names "Facilities, HR, And Daily Transport Operations Teams"), plus enterprise travel and approval teams and the finance people who sign off on transport spend. They arrive to understand what Traflinq does, whether it can cut their transport costs, and whether it is credible enough to book a demo.
- **Secondary:** existing clients and job seekers looking for support, careers and legal pages.
- The product itself (portals for company admins, Traflinq operations and vendors) lives in the separate `cort-webapp` repository; its PRODUCT.md is the source for product facts.

## Product Purpose

Traflinq is "The Operating System for Corporate Mobility": one platform for a company's daily employee commute (fixed-route shuttles) and on-demand chauffeur rides, run as a managed service.

The main outcome the product must prove to a client is **money saved**: find cost leakage (billing leaks, route redundancies, idle or under-used vehicles, vendor over-charging) and show the savings. Reliable daily operations come second, with **live tracking** the most important part of operations.

Success for a company admin: they can see at a glance what they are spending, where it is leaking, what to do about it, and that today's transport is running.

## Positioning

Traflinq audits transport costs from the company's own trip, fuel, roster and occupancy data and turns them into ranked, priced savings opportunities, while also running the transport itself (shuttles, chauffeur, vendors) on the same platform. Savings are estimated from real operating data, not generic benchmarks.

## Operating Context

- This repository is the public marketing site (traflinq.com): Next.js App Router, next-intl (English, Arabic on `/sa`), Framer Motion, Tailwind 4, shadcn UI kit.
- Main conversions: book a demo (Google Calendar link), request a strategic briefing, run the self-audit savings calculator.

- Company admins check the overview dashboard daily: headline figures, savings opportunities, live operations, spend against a monthly budget, and what needs action (unassigned bookings, outstanding invoices, high-priority leakage).
- Deeper work happens in Analytics (cost optimisation, fleet analytics), bookings, route rosters, shuttle and chauffeur reports, invoices, vendors and employees.
- Money is in PKR, shown as full amounts.
- Fulfilment differs by company: Traflinq-managed chauffeur (billed), self-managed (own drivers, never billed) and external-vendor trips. Spend figures only make sense for billed fulfilment.

## Capabilities and Constraints

- Services per company: chauffeur and/or shuttle; surfaces show only what a company runs.
- Savings report can be locked per company; locked companies see the headline total but not per-opportunity amounts.
- AI insights are a per-company feature flag.
- **The market-rate vs Traflinq-rate difference is not a saving.** Never present it as savings anywhere (it is stored per trip as `savings_amount` and summed into the dashboard API's `chauffeur.totalSavings`). Real savings are cost leakage found in the company's own data and measured before/after comparisons against the company's own previous vendor costs.
- Market today: **Pakistan** (Karachi and Lahore). **Saudi Arabia and Arabic** are upcoming: the code already has Arabic translations, RTL support and `/sa` routes, so keep them working, but they are not live markets yet.
- Stack: this repo is the marketing site; the product web app is `../cort-webapp` and its backend `../cort-backend`.

## Brand Commitments

- Customer-facing name: **Traflinq** (capital T only, one word). "Cort" is a legacy internal name (PRD, enum values like `CORT_MANAGED`) and never appears to users; "TrafLinq" is a misspelling to fix where found.
- Voice (from traflinq.com): confident, short and plain. Website phrases include "One Platform. Every Employee Moves." and "Eliminate billing leaks & route redundancies."
- Logo assets: `public/app_icon.png`, `public/traflinq_light_no_tagline*.png|svg`, `public/traflinq_dark_no_tagline*.png|svg`.

## Evidence on Hand

- Website proof point: "Used by 40+ fleets in Karachi & Lahore."
- No client logos, testimonials or published savings percentages exist; do not invent any.
- Real per-company figures come only from the API (dashboard stats, cost optimisation, savings dashboard).

## Product Principles

1. **Savings first.** On client surfaces, cost leakage and money saved lead; everything else supports them.
2. **Live operations stay close.** Tracking what is moving right now comes right after savings.
3. **Only real numbers.** Every figure comes from the company's own data; missing data shows as missing, never as an estimate dressed up as fact.
4. **Show only what applies.** Each company sees the services, figures and actions that match how it runs.
5. **Action over reporting.** Pair each problem with the next step (assign a driver, see how to save, pay an invoice).
