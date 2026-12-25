'use client'

import { useAuth } from '@/providers/Auth'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React, { Fragment, useEffect, useState } from 'react'

export const LogoutPage: React.FC = () => {
  const { logout } = useAuth()
  const searchParams = useSearchParams()
  const nextPath = searchParams.get('next')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logout()
        setSuccess('You have been logged out.')
      } catch {
        setError('You are already logged out.')
      }

      if (nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//')) {
        window.location.href = nextPath
      }
    }

    void performLogout()
  }, [logout, nextPath])

  return (
    <Fragment>
      {(error || success) && (
        <div className="rounded-xl border border-border bg-card p-8 space-y-4 text-center">
          <h1 className="font-serif text-3xl text-foreground">{error || success}</h1>
          <p className="text-sm text-muted-foreground">
            You&apos;re now browsing Second Crack Coffee as a guest customer.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Browse Coffee Shop
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Sign in as Customer
            </Link>
          </div>
        </div>
      )}
    </Fragment>
  )
}
