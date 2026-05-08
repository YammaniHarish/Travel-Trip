import { useState } from 'react'
import Stepper from './components/Stepper'
import YourDetails from './components/YourDetails'
import DateSelection from './components/DateSelection'
import Guests from './components/Guests'
import TravelAssistance from './components/TravelAssistance'
import Confirmation from './components/Confirmation'
import Success from './components/Success'
import './index.css'

const stepsList = [
  { stepId: 'YOUR_DETAILS', displayText: 'Your Details' },
  { stepId: 'DATE_SELECTION', displayText: 'Date Selection' },
  { stepId: 'GUESTS', displayText: 'Guests' },
  { stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance' },
  { stepId: 'CONFIRMATION', displayText: 'Confirmation' },
]

const initialTripDetails = {
  name: '',
  startLocation: '',
  endLocation: '',
  startDate: '',
  endDate: '',
  adults: 1,
  children: 0,
  infants: 0,
  assistanceNeeded: false,
  assistanceType: '',
}

function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [tripDetails, setTripDetails] = useState(initialTripDetails)
  const [isConfirmed, setIsConfirmed] = useState(false)

  const handleNext = (details) => {
    setTripDetails((prev) => ({ ...prev, ...details }))
    setCurrentStepIndex((prev) => prev + 1)
  }

  const handlePrevious = () => {
    setCurrentStepIndex((prev) => prev - 1)
  }

  const handleConfirm = () => {
    setIsConfirmed(true)
  }

  const handleCancel = () => {
    setTripDetails(initialTripDetails)
    setCurrentStepIndex(0)
  }

  const handleBookNewTrip = () => {
    setTripDetails(initialTripDetails)
    setCurrentStepIndex(0)
    setIsConfirmed(false)
  }

  const renderStepContent = () => {
    if (isConfirmed) {
      return <Success onBookNewTrip={handleBookNewTrip} />
    }

    const currentStep = stepsList[currentStepIndex].stepId

    switch (currentStep) {
      case 'YOUR_DETAILS':
        return (
          <YourDetails
            details={tripDetails}
            onNext={handleNext}
          />
        )
      case 'DATE_SELECTION':
        return (
          <DateSelection
            details={tripDetails}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 'GUESTS':
        return (
          <Guests
            details={tripDetails}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 'TRAVEL_ASSISTANCE':
        return (
          <TravelAssistance
            details={tripDetails}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 'CONFIRMATION':
        return (
          <Confirmation
            details={tripDetails}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="app-container">
      {!isConfirmed && (
        <Stepper
          stepsList={stepsList}
          currentStepIndex={currentStepIndex}
        />
      )}
      <main className="main-content">
        {renderStepContent()}
      </main>
    </div>
  )
}

export default App
