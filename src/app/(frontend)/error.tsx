'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Page Error]', error.digest ?? error.message, error)
  }, [error])
  return (
    <section className="section pt-40">
      <div className="container-zid max-w-xl mx-auto text-center">
        <h1 className="heading-xl mb-4">Nešto je pošlo po krivu</h1>
        <p className="body-md mb-8">
          Pokušajte ponovo ili se vratite na početnu stranicu.
        </p>
        <div className="flex gap-4 justify-center">
          <button onClick={reset} className="btn btn-primary">
            Pokušaj ponovo
          </button>
          <a href="/" className="btn btn-outline">
            Početna
          </a>
        </div>
      </div>
    </section>
  )
}
