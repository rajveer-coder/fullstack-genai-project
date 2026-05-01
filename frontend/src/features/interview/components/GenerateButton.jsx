import React from 'react'

const GenerateButton = ({ isLoading, onClick, disabled }) => {
  return (
    <button
      className="generate-btn"
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-label="Generate Interview Strategy"
    >
      <span>⚡</span>
      {isLoading ? 'Generating...' : 'Generate My Interview Strategy'}
    </button>
  )
}

export default GenerateButton
