import { useLayout } from '@/context'
import { AppIcon } from '@/core/appicon'
import { IconButton, Stack } from '@mui/material'

export default function SidebarHeader() {
  const { setSidebarOpen } = useLayout()

  return (
    <Stack
      direction='row'
      justifyContent='space-between'
      padding='16px 20px'
      alignItems='center'
      sx={theme => ({
        backgroundColor: theme.palette.warning.main
      })}
    >
      <AppIcon name='logo' width={87} height={24} />
      <IconButton onClick={() => setSidebarOpen(false)}>
        <AppIcon name='close' size={10} />
      </IconButton>
    </Stack>
  )
}
