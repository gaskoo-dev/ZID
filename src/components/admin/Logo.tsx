'use client'
import React from 'react'

const Logo: React.FC = () => {
  return (
    <div className="custom-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <img
        src="/ZID-logo.png"
        alt="ZID Interijeri"
        style={{
          width: 'auto',
          height: '32px',
          objectFit: 'contain',
        }}
      />
      <span style={{ 
        fontFamily: 'serif', 
        fontSize: '1rem', 
        letterSpacing: '0.05em', 
        textTransform: 'uppercase',
        color: 'var(--theme-text)',
        fontWeight: 400
      }}>
        ZID Admin
      </span>
    </div>
  )
}

export default Logo
