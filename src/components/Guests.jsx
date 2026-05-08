import { useState } from 'react'

const Guests = ({ details, onNext, onPrevious }) => {
  const [adults, setAdults] = useState(details.adults)
  const [children, setChildren] = useState(details.children)
  const [infants, setInfants] = useState(details.infants)

  const handleNext = () => {
    onNext({ adults, children, infants })
  }

  return (
    <div>
      <h1>Guests</h1>
      <p className="subtitle">Select the number of guests for the trip</p>
      <div className="form">
        <div className="guest-item">
          <div className="guest-info">
            <h3>Adults</h3>
            <p>Age 13 or above</p>
          </div>
          <div className="counter">
            <button 
              className="counter-btn" 
              onClick={() => adults > 1 && setAdults(adults - 1)}
            >-</button>
            <span>{adults}</span>
            <button 
              className="counter-btn" 
              onClick={() => setAdults(adults + 1)}
            >+</button>
          </div>
        </div>

        <div className="guest-item">
          <div className="guest-info">
            <h3>Children</h3>
            <p>Age 2-12</p>
          </div>
          <div className="counter">
            <button 
              className="counter-btn" 
              onClick={() => children > 0 && setChildren(children - 1)}
            >-</button>
            <span>{children}</span>
            <button 
              className="counter-btn" 
              onClick={() => setChildren(children + 1)}
            >+</button>
          </div>
        </div>

        <div className="guest-item">
          <div className="guest-info">
            <h3>Infants</h3>
            <p>Under 2</p>
          </div>
          <div className="counter">
            <button 
              className="counter-btn" 
              onClick={() => infants > 0 && setInfants(infants - 1)}
            >-</button>
            <span>{infants}</span>
            <button 
              className="counter-btn" 
              onClick={() => setInfants(infants + 1)}
            >+</button>
          </div>
        </div>

        <div className="button-group">
          <button type="button" className="btn-prev" onClick={onPrevious}>Previous</button>
          <button type="button" className="btn-next" onClick={handleNext}>Next</button>
        </div>
      </div>
    </div>
  )
}

export default Guests
