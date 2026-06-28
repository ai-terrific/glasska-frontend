import { createBrowserRouter } from 'react-router-dom'

import { routers } from '@/configs/routers'
import Layout from '@/layout'
import Landing from '@/pages/landing'
import MemberShip from '@/pages/membership'
import Services from '@/pages/services'
import MySubmission from '@/pages/mysubmission'
import CreateSubmission from '@/pages/createsubmission'
import Feature from '@/pages/feature'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout role='landing' />,
    children: [
      {
        path: routers.LANDING,
        element: <Landing />
      },
      {
        path: routers.FEATURE,
        element: <Feature />
      }
    ]
  },
  {
    path: '/',
    element: <Layout role='hybrid' />,
    children: [
      {
        path: routers.MEMBERSHIP,
        element: <MemberShip />
      },
      {
        path: routers.SERVICES,
        element: <Services />
      },
      {
        path: routers.MY_SUBMISSION,
        element: <MySubmission />
      },
      {
        path: routers.CREATE_SUBMISSION,
        element: <CreateSubmission />
      }
    ]
  }
])

export default routes
