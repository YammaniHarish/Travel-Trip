const Success = ({ onBookNewTrip }) => {
  const successImageUrl = 'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

  return (
    <div className="success-container">
      <img 
        src={successImageUrl} 
        alt="success" 
        className="success-img"
      />
      <h1 className="success-title">Success</h1>
      <p className="success-msg">Your trip has been booked successfully</p>
      <button 
        type="button" 
        className="btn-next" 
        onClick={onBookNewTrip}
      >
        Book New Trip
      </button>
    </div>
  )
}

export default Success
