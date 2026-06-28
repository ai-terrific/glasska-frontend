import { createContext, useState, ReactNode, Dispatch, useContext, memo } from 'react'

type LayoutContextProps = {
  sidebarOpen: boolean
  setSidebarOpen: Dispatch<React.SetStateAction<boolean>>
}

export const LayoutContext = createContext<LayoutContextProps | undefined>(undefined)

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false)

  return (
    <LayoutContext.Provider
      value={{
        sidebarOpen,
        setSidebarOpen
      }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const ctx = useContext(LayoutContext)

  if (!ctx) {
    throw new Error('useLayout() must be used inside DialogProvider')
  }

  return ctx
}

export default memo(LayoutProvider)
