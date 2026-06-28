import { RouterProvider } from 'react-router-dom'

import routes from './routes'
import { AppTheme } from './theme'
import LayoutProvider from './context/layout.context'
import PayProvider from './context/payway.context'

import './App.css'
import { SubmissionProvider } from './context/submission.context'

function App() {
  return (
    <AppTheme>
      <LayoutProvider>
        <SubmissionProvider>
          <PayProvider>
            <RouterProvider router={routes} />
          </PayProvider>
        </SubmissionProvider>
      </LayoutProvider>
    </AppTheme>
  )
}

export default App
