import clsx from 'clsx'
import React from 'react'

export function LogoIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      aria-label="Second Crack Coffee logo"
      viewBox="0 0 28 28"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      className={clsx('h-6 w-6 text-[#B4521F]', props.className)}
      fill="none"
    >
      <ellipse cx="14" cy="14" rx="10" ry="12" fill="currentColor" />
      <path
        d="M15.5 3.5C11.5 9.5 16.5 18.5 12.5 24.5"
        stroke="#F3E6D3"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
