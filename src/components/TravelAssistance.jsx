import { useState } from 'react'

const TravelAssistance = ({ details, onNext, onPrevious }) => {
  const [assistanceNeeded, setAssistanceNeeded] = useState(details.assistanceNeeded)
  const [assistanceType, setAssistanceType] = useState(details.assistanceType || 'Personal Assistance')

  const handleNext = () => {
    onNext({ assistanceNeeded, assistanceType: assistanceNeeded ? assistanceType : '' })
  }

  return (
    <div>
      <h1>Travel Assistance</h1>
      <p className="subtitle">Select your travel assistance</p>
      <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
        <div className="form-group checkbox-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
          <input
            id="assistanceNeeded"
            type="checkbox"
            checked={assistanceNeeded}
            onChange={(e) => setAssistanceNeeded(e.target.checked)}
            style={{ width: 'auto' }}
          />
          <label htmlFor="assistanceNeeded">Travel assistance needed</label>
        </div>

        {assistanceNeeded && (
          <div className="form-group">
            <label htmlFor="assistanceType">Assistance Type</label>
            <select
              id="assistanceType"
              value={assistanceType}
              onChange={(e) => setAssistanceType(e.target.value)}
            >
              <option value="Personal Assistance">Personal Assistance</option>
              <option value="Wheelchair Assistance">Wheelchair Assistance</option>
              <option value="Medical Assistance">Medical Assistance</option>
            </select>
          </div>
        )}

        <div className="button-group">
          <button type="button" className="btn-prev" onClick={onPrevious}>Previous</button>
          <button type="submit" className="btn-next">Next</button>
        </div>
      </form>
    </div>
  )
}

export default TravelAssistance
