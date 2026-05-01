import React from 'react'

const SelfDescriptionSection = ({ value, onChange }) => {
  return (
    <div className="self-description">
      <div className="section-label">
        <span>✍️</span>
        Quick Self-Description
      </div>
      <textarea
        className="panel__textarea panel__textarea--short"
        placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SelfDescriptionSection
