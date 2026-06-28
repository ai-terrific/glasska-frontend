import { Box, Button, Container, IconButton, Stack, Typography, useColorScheme } from '@mui/material'
import { Link } from 'react-router-dom'

import { headerNavs } from '@/constants/nav'
import { AppIcon } from '@/core/appicon'
import ColorModeButton from '@/core/colormodebutton'
import { useDeviceType } from '@/hooks/useDeviceType'
import { useLayout } from '@/context'

export default function Header() {
  const { mode } = useColorScheme()
  const { setSidebarOpen } = useLayout()

  const { isDesktop } = useDeviceType()

  const handleDrawerOpen = () => {
    setSidebarOpen(true)
  }

  return (
    <Box
      position='fixed'
      width='100%'
      padding={!isDesktop ? '16px 20px' : '16px 150px'}
      zIndex={1000}
      sx={theme => ({
        borderBottom: '1px solid',
        borderColor: theme.palette.divider,
        backgroundColor: mode === 'dark' ? theme.palette.warning.main : '#fff'
      })}
    >
      <Container>
        <Stack direction='row' justifyContent='space-between' alignItems='center'>
          <Stack gap='50px' direction='row' width='100%' alignItems='center'>
            <Link to='/'>
              <AppIcon name='logo' width={71} height={20} />
            </Link>
            <Stack component='ul' direction='row' gap={4}>
              {isDesktop &&
                headerNavs.map((item, index) => (
                  <Stack component='li' key={`index-${index}`}>
                    <Typography
                      variant='subtitle1'
                      component={Link}
                      to={item.link}
                      color={mode === 'light' ? 'textDisabled.light' : 'textDisabled'}
                      textTransform='capitalize'
                    >
                      {item.title}
                    </Typography>
                  </Stack>
                ))}
            </Stack>
          </Stack>

          <Stack direction='row' gap='10px'>
            <ColorModeButton />
            <Button
              startIcon={<AppIcon name='upload' size={16} />}
              sx={{
                fontWeight: 600
              }}
            >
              submit
            </Button>
            <IconButton>
              <AppIcon name='profile' size={16} />
            </IconButton>
            {!isDesktop && (
              <IconButton onClick={handleDrawerOpen}>
                <AppIcon name='menu' size={16} />
              </IconButton>
            )}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
