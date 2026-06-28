import { useState } from 'react'
import { Box, Divider, styled, Tab, Tabs } from '@mui/material'

import { sidebarNavs } from '@/constants'
import { AppIcon, IconName } from '@/core/appicon'

const SidebarBox = styled(Box)(({ theme }) => ({
  padding: '50px 40px',
  width: '320px',
  color: theme.palette.warning.main,
  borderRight: '1px solid',
  borderColor: theme.palette.divider,
  backgroundColor: theme.palette.warning.main,
  height: '100%',
  [theme.breakpoints.down('lg')]: {
    padding: '20px'
  }
}))

export default function DashboardSidebar() {
  const [selectedTab, setSelectedTab] = useState<number>(0)

  const handleTabChange = (_: React.SyntheticEvent, value: number) => {
    setSelectedTab(value)
  }

  return (
    <SidebarBox>
      <Tabs value={selectedTab} onChange={handleTabChange}>
        {sidebarNavs.map((item, index) => (
          <Tab
            label={item.title}
            key={`index-${index}`}
            value={index}
            icon={<AppIcon size={20} name={item.icon as IconName} />}
          />
        ))}
        <Divider />
        <Tab label='sign out' icon={<AppIcon size={20} name='log-out' />} />
      </Tabs>
    </SidebarBox>
  )
}
