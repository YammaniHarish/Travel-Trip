const Confirmation = ({ details, onConfirm, onCancel }) => {
  return (
    <div>
      <h1>Confirmation</h1>
      <p className="subtitle">Confirm your details</p>
      <div className="confirmation-summary">
        <div className="summary-item">
          <span className="summary-label">Name:</span>
          <span className="summary-value">{details.name}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Start Location:</span>
          <span className="summary-value">{details.startLocation}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">End Location:</span>
          <span className="summary-value">{details.endLocation}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Start Date:</span>
          <span className="summary-value">{details.startDate}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">End Date:</span>
          <span className="summary-value">{details.endDate}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Guests:</span>
          <span className="summary-value">
            {details.adults} Adults, {details.children} Children, {details.infants} Infants
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Travel Assistance:</span>
          <span className="summary-value">
            {details.assistanceNeeded ? details.assistanceType : 'None'}
          </span>
        </div>
      </div>

      <div className="button-group">
        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn-confirm" onClick={onConfirm}>Confirm</button>
      </div>
    </div>
  )
}

export default Confirmation
