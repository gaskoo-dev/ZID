'use client'
import React from 'react'

const Icon: React.FC = () => {
  return (
    <div className="custom-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <img
        src="/favicon.ico"
        alt="ZID"
        style={{
          width: '24px',
          height: '24px',
        }}
      />
    </div>
  )
}

export default Icon
