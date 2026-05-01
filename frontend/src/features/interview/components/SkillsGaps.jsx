import React from 'react'

const SkillsGaps = ({ skills = [], roadmapItems = [] }) => {
  return (
    <aside className="interview-skills-panel">
      <div className="skills-section">
        <h3 className="skills-title">Skills Gaps</h3>
        {skills.length > 0 ? (
          <div className="skills-list">
            {skills.map((skill, idx) => (
              <div key={idx} className="skill-tag">
                {skill}
              </div>
            ))}
          </div>
        ) : (
          <p className="skills-empty">
            Skills gap analysis will appear here
          </p>
        )}
      </div>

      {roadmapItems.length > 0 && (
        <div className="roadmap-section">
          <h3 className="roadmap-title">Preparation Roadmap</h3>
          <div className="roadmap-items">
            {roadmapItems.map((item, idx) => (
              <div key={idx} className="roadmap-item">
                <span className="roadmap-step">Step {idx + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}

export default SkillsGaps
