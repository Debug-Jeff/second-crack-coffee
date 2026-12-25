import React from 'react'

export const Logo = () => {
  return (
    <span className="inline-flex items-center gap-2 font-serif text-lg font-bold tracking-tight text-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="h-6 w-6 text-[#B4521F]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="14" cy="14" rx="10" ry="12" fill="currentColor" />
        <path
          d="M15.5 3.5C11.5 9.5 16.5 18.5 12.5 24.5"
          stroke="#F3E6D3"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span>Second Crack</span>
    </span>
  )
}
