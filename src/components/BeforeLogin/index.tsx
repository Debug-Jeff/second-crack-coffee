import React from 'react'

export const BeforeLogin: React.FC = () => {
  const showDemoCreds = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'

  return (
    <div style={{ marginBottom: '1rem' }}>
      <p style={{ marginBottom: '0.5rem' }}>
        <b>Second Crack Coffee — Storefront CMS</b>
      </p>
      <p style={{ fontSize: '0.875rem', opacity: 0.85, marginBottom: '0.75rem' }}>
        Edit coffee lots, bag weights, prices, inventory, and homepage blocks live. Looking to shop?{' '}
        <a href="/">Return to storefront</a>.
      </p>
      {showDemoCreds && (
        <div
          style={{
            padding: '0.75rem 0.9rem',
            borderRadius: '8px',
            border: '1px solid rgba(180, 82, 31, 0.35)',
            background: 'rgba(243, 230, 211, 0.25)',
            fontSize: '0.82rem',
            lineHeight: 1.5,
          }}
        >
          <b>Live Showcase Admin Account (after seed):</b>
          <div>
            Email: <code>admin@secondcrack.demo</code>
          </div>
          <div>
            Password: <code>SecondCrack2026!</code>
          </div>
        </div>
      )}
    </div>
  )
}
