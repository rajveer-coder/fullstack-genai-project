import React from 'react'

const ResumeUploadSection = ({ fileName, onUpload }) => {
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      onUpload(file)
    }
  }

  return (
    <div className="upload-section">
      <div className="section-label">
        <span>📄</span>
        Upload Resume
        <span className="badge badge--best">Best Result</span>
      </div>
      <label htmlFor="resume-input" className="dropzone">
        <div className="dropzone__icon">📁</div>
        <p className="dropzone__title">Click to upload or drag & drop</p>
        <p className="dropzone__subtitle">PDF or DOCX (Max 5MB)</p>
      </label>
      <input
        id="resume-input"
        type="file"
        hidden
        accept=".pdf,.docx"
        onChange={handleFileSelect}
      />
      {fileName && <p className="file-name">✓ {fileName}</p>}
    </div>
  )
}

export default ResumeUploadSection
