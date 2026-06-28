import { createContext, useState, ReactNode, Dispatch, useContext, memo } from 'react'

import { type GradingType, type PayRoleType, type MembershipType } from '@/types/pay'

type PayContextProps = {
  membership: MembershipType
  setMembership: Dispatch<React.SetStateAction<MembershipType>>
  grading: GradingType
  setGrading: Dispatch<React.SetStateAction<GradingType>>
  payRole: PayRoleType
  setPayRole: Dispatch<React.SetStateAction<PayRoleType>>
}

export const PayContext = createContext<PayContextProps | undefined>(undefined)

export const PayProvider = ({ children }: { children: ReactNode }) => {
  const [membership, setMembership] = useState<MembershipType>('bronze')
  const [grading, setGrading] = useState<GradingType>('economy')
  const [payRole, setPayRole] = useState<PayRoleType>('year')

  return (
    <PayContext.Provider
      value={{
        membership,
        setMembership,
        grading,
        setGrading,
        payRole,
        setPayRole
      }}
    >
      {children}
    </PayContext.Provider>
  )
}

export function usePay() {
  const ctx = useContext(PayContext)

  if (!ctx) {
    throw new Error('useLayout() must be used inside DialogProvider')
  }

  return ctx
}

export default memo(PayProvider)
