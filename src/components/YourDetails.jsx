import { useState } from 'react'

const YourDetails = ({ details, onNext }) => {
  const [name, setName] = useState(details.name)
  const [startLocation, setStartLocation] = useState(details.startLocation)
  const [endLocation, setEndLocation] = useState(details.endLocation)
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!name) newErrors.name = 'Enter your name'
    if (!startLocation) newErrors.startLocation = 'Enter your start location'
    if (!endLocation) newErrors.endLocation = 'Enter your end location'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onNext({ name, startLocation, endLocation })
  }

  return (
    <div>
      <h1>Your Details</h1>
      <p className="subtitle">Enter your personal details to book a trip</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label For="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error-message">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="startLocation">Start Location</label>
          <input
            id="startLocation"
            type="text"
            placeholder="Enter start location"
            value={startLocation}
            onChange={(e) => setStartLocation(e.target.value)}
          />
          {errors.startLocation && <p className="error-message">{errors.startLocation}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="endLocation">End Location</label>
          <input
            id="endLocation"
            type="text"
            placeholder="Enter end location"
            value={endLocation}
            onChange={(e) => setEndLocation(e.target.value)}
          />
          {errors.endLocation && <p className="error-message">{errors.endLocation}</p>}
        </div>

        <div className="button-group">
          <button type="submit" className="btn-next">Next</button>
        </div>
      </form>
    </div>
  )
}

export default YourDetails
