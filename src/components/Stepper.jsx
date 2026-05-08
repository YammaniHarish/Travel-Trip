const Stepper = ({ stepsList, currentStepIndex }) => {
  const completedImageUrl = 'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

  return (
    <aside className="sidebar">
      {stepsList.map((step, index) => {
        const isActive = index === currentStepIndex
        const isCompleted = index < currentStepIndex
        
        return (
          <div 
            key={step.stepId} 
            className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
          >
            {isCompleted ? (
              <img 
                src={completedImageUrl} 
                alt={step.displayText} 
                className="completed-icon"
              />
            ) : (
              <div className="step-number">{index + 1}</div>
            )}
            <p className="step-text">{step.displayText}</p>
          </div>
        )
      })}
    </aside>
  )
}

export default Stepper
