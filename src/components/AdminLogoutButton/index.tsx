import React from 'react'

export const AdminLogoutButton: React.FC = () => {
  return (
    <div className="sc-nav-footer">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="sc-nav-cuboid sc-nav-cuboid--store">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
        <span>View Storefront</span>
      </a>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/logout?next=/" className="sc-nav-cuboid sc-nav-cuboid--logout">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span>Log out</span>
      </a>
    </div>
  )
}
