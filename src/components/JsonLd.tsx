import React from 'react'
import { SITE_URL } from '../lib/constants'

export default function JsonLd() {
  const siteUrl = SITE_URL
  const businessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "additionalType": "https://schema.org/HomeAndConstructionBusiness",
    "name": "ZID — Zorana Interior Design",
    "image": `${siteUrl}/ZID-logo.png`,
    "@id": siteUrl,
    "url": siteUrl,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Split",
      "postalCode": "21000",
      "addressCountry": "HR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.5081,
      "longitude": 16.4402
    },
    "sameAs": [
      siteUrl
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
    />
  )
}
