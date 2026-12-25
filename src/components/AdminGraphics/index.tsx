import React from 'react'

export const AdminIcon: React.FC = () => (
  <svg
    aria-label="Second Crack Coffee"
    viewBox="0 0 28 28"
    width={24}
    height={24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block' }}
  >
    <ellipse cx="14" cy="14" rx="10" ry="12" fill="#D8571D" />
    <path
      d="M15.5 3.5C11.5 9.5 16.5 18.5 12.5 24.5"
      stroke="#FFFDF9"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
)

export const AdminLogo: React.FC = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      fontFamily: "'Newsreader', Georgia, serif",
      fontSize: '1.65rem',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      color: 'var(--theme-text)',
    }}
  >
    <AdminIcon />
    <span>Second Crack</span>
  </div>
)
