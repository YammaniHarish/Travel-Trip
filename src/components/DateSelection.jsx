import { useState } from 'react'

const DateSelection = ({ details, onNext, onPrevious }) => {
  const [startDate, setStartDate] = useState(details.startDate)
  const [endDate, setEndDate] = useState(details.endDate)
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!startDate) newErrors.startDate = 'Select start date'
    if (!endDate) newErrors.endDate = 'Select end date'
    
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)
      if (end < start) {
        newErrors.endDate = 'The end date cannot be less than the start date'
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onNext({ startDate, endDate })
  }

  return (
    <div>
      <h1>Date Selection</h1>
      <p className="subtitle">Select your start and end date of the trip</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="startDate">Start Date</label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          {errors.startDate && <p className="error-message">{errors.startDate}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="endDate">End Date</label>
          <input
            id="endDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          {errors.endDate && <p className="error-message">{errors.endDate}</p>}
        </div>

        <div className="button-group">
          <button type="button" className="btn-prev" onClick={onPrevious}>Previous</button>
          <button type="submit" className="btn-next">Next</button>
        </div>
      </form>
    </div>
  )
}

export default DateSelection
