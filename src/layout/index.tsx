import { Suspense } from 'react'
import { Box, Drawer, Stack } from '@mui/material'
import { Outlet } from 'react-router-dom'

import { useLayout } from '@/context'

import Header from './header'
import DashboardSidebar from './sidebar/dashboard'
import TopFooter from './footer/top'
import BottomFooter from './footer/bottom'
import LandingSidebar from './sidebar/landing'
import SidebarHeader from './sidebar/header'

export default function Layout({ role = 'dashboard' }: { role?: 'dashboard' | 'landing' | 'hybrid' | 'search' }) {
  const { sidebarOpen, setSidebarOpen } = useLayout()

  const handleClose = () => {
    setSidebarOpen(false)
  }

  return (
    <Box>
      <Header />
      <Stack paddingTop='72px' direction='row'>
        {role === 'dashboard' && <DashboardSidebar />}
        <Stack
          width='100%'
          sx={theme => ({
            backgroundColor: role === 'hybrid' ? '#19191B' : '',
            ...theme.applyStyles('light', {
              backgroundColor: role === 'hybrid' ? '#FBFBFB' : ''
            }),
            minHeight: role === 'hybrid' ? 'calc(100vh - 125px)' : '100%'
          })}
        >
          <Suspense>
            <Outlet />
          </Suspense>
        </Stack>
      </Stack>
      {role === 'landing' && <TopFooter />}
      {role !== 'search' && <BottomFooter backgroundColor={role === 'hybrid' ? 'warning.main' : ''} />}

      {(role === 'landing' || role === 'dashboard') && (
        <Drawer
          open={sidebarOpen}
          onClose={handleClose}
          anchor={role === 'dashboard' ? 'right' : 'top'}
          slotProps={{
            paper: {
              style: {
                borderRadius: '0px'
              }
            }
          }}
        >
          <SidebarHeader />
          {role === 'landing' && <LandingSidebar />}
          {role === 'dashboard' && <DashboardSidebar />}
        </Drawer>
      )}
    </Box>
  )
}
