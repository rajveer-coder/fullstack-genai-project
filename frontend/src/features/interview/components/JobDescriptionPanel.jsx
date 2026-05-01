import React from 'react'

const JobDescriptionPanel = ({ value, onChange, charCount = 0, maxChars = 5000 }) => {
  return (
    <div className="panel panel--left">
      <div className="panel__header">
        <span className="panel__icon">📌</span>
        <h2>Target Job Description</h2>
        <span className="badge badge--required">Required</span>
      </div>
      <p className="section-label">
        Paste the full job description here... e.g. "Senior Frontend Engineer at Google requires
        proficiency in React, TypeScript, and large-scale system design."
      </p>
      <textarea
        className="panel__textarea"
        placeholder="Paste job description here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="char-counter">{charCount} / {maxChars} chars</div>
    </div>
  )
}

export default JobDescriptionPanel
