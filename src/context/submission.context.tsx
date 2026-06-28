import { GradingDetailsType } from '@/types/submission'
import React, { createContext, useState, ReactNode, Dispatch, useContext, memo } from 'react'

type SubmissionContextProps = {
  step: number
  setStep: Dispatch<React.SetStateAction<number>>
  gradingDetails: GradingDetailsType
  setGradingDetails: Dispatch<React.SetStateAction<GradingDetailsType>>
  handleNextStep: () => void
  handlePreviousStep: () => void
}

export const SubmissionContext = createContext<SubmissionContextProps | undefined>(undefined)

export const SubmissionProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState<number>(0)
  const [gradingDetails, setGradingDetails] = useState<GradingDetailsType>({
    cardAmount: 2,
    declValue: 120,
    itemType: 'standard card grading',
    serviceLevel: 'economy'
  })

  const handleNextStep = () => {
    setStep(step + 1)
  }
  const handlePreviousStep = () => {
    setStep(step - 1)
  }

  return (
    <SubmissionContext.Provider
      value={{
        handleNextStep,
        handlePreviousStep,
        step,
        setStep,
        gradingDetails,
        setGradingDetails
      }}
    >
      {children}
    </SubmissionContext.Provider>
  )
}

export function useSubmission() {
  const ctx = useContext(SubmissionContext)

  if (!ctx) {
    throw new Error('useSubmission() must be used inside DialogProvider')
  }

  return ctx
}

export default memo(SubmissionProvider)
