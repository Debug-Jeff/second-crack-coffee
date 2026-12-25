import { cn } from '@/utilities/cn'
import { ShoppingBag } from 'lucide-react'
import React from 'react'

export function OpenCartButton({
  className,
  quantity,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string
  quantity?: number
}) {
  return (
    <button
      type="button"
      aria-label={quantity ? `Open cart with ${quantity} items` : 'Open cart'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold tracking-wide text-foreground shadow-xs transition-all hover:border-[#B84A1A] hover:bg-secondary/80 cursor-pointer',
        className,
      )}
      {...rest}
    >
      <ShoppingBag className="h-3.5 w-3.5 text-[#B84A1A]" strokeWidth={2.1} />
      <span>Cart</span>
      {typeof quantity === 'number' && quantity > 0 ? (
        <span className="inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#B84A1A] px-1.5 font-mono text-[10px] font-bold leading-none text-white">
          {quantity}
        </span>
      ) : null}
    </button>
  )
}
