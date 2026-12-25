import React from 'react'

import { SeedButton } from './SeedButton'
import './index.css'

export const GettingStarted: React.FC = () => {
  return (
    <section className="sc-studio-hero">
      <div className="sc-studio-hero__top">
        <span className="sc-studio-pill">
          <span className="sc-studio-dot" />
          Second Crack Roastery Studio
        </span>
        <div className="sc-studio-top-links">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/logout?next=/" className="sc-studio-link sc-studio-link--ghost">
            Log out &amp; view as customer
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="sc-studio-link">
            View live storefront &rarr;
          </a>
        </div>
      </div>

      <h2 className="sc-studio-hero__title">Craft your catalog, lots &amp; stories.</h2>
      <p className="sc-studio-hero__sub">
        Publish single-origin bags, adjust 250g / 1kg grind variants, manage orders, and edit
        storefront copy from one calm editorial workspace.
      </p>

      <div className="sc-studio-actions">
        <a href="/admin/collections/products/create" className="sc-btn sc-btn--primary">
          + New Coffee Lot
        </a>
        <a href="/admin/collections/orders" className="sc-btn sc-btn--secondary">
          Review Orders
        </a>
        <a href="/admin/collections/pages" className="sc-btn sc-btn--secondary">
          Edit Storefront Pages
        </a>
        <div className="sc-seed-wrap">
          <SeedButton />
        </div>
      </div>
    </section>
  )
}
