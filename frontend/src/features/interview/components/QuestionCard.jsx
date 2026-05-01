import React from 'react'

const QuestionCard = ({ type, title, description, index }) => {
  const getTypeColor = () => {
    return type === 'technical' ? 'technical' : 'behavioral'
  }

  return (
    <div className={`question-card question-card--${getTypeColor()}`}>
      <div className="question-card__header">
        <span className="question-card__badge">{type.toUpperCase()}</span>
        <span className="question-card__number">Q{index + 1}</span>
      </div>
      <h4 className="question-card__title">{title}</h4>
      {description && <p className="question-card__description">{description}</p>}
    </div>
  )
}

export default QuestionCard
