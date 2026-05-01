import React from 'react'

const MainContent = ({ technicalQuestions = [], behavioralQuestions = [] }) => {
  const totalQuestions = technicalQuestions.length + behavioralQuestions.length

  return (
    <main className="interview-main-content">
      <div className="content-header">
        <h2>Interview Preparation Guide</h2>
        <p className="content-subtitle">
          {totalQuestions > 0
            ? `${totalQuestions} questions tailored for your profile`
            : 'Loading your personalized interview questions...'}
        </p>
      </div>

      {totalQuestions > 0 ? (
        <div className="content-body">
          {technicalQuestions.length > 0 && (
            <section className="questions-section">
              <h3 className="section-title">
                <span className="title-icon">🔧</span>
                Technical Questions
              </h3>
              <div className="questions-grid">
                {technicalQuestions.map((q, idx) => (
                  <div key={idx} className="question-item">
                    <h4>{q}</h4>
                  </div>
                ))}
              </div>
            </section>
          )}

          {behavioralQuestions.length > 0 && (
            <section className="questions-section">
              <h3 className="section-title">
                <span className="title-icon">💭</span>
                Behavioral Questions
              </h3>
              <div className="questions-grid">
                {behavioralQuestions.map((q, idx) => (
                  <div key={idx} className="question-item">
                    <h4>{q}</h4>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state__icon">🎯</div>
          <p>Your interview questions will appear here once generated.</p>
          <p className="empty-state__subtitle">
            This may take up to 30 seconds as our AI analyzes your profile and the job description.
          </p>
        </div>
      )}
    </main>
  )
}

export default MainContent
