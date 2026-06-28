import { Box, Grid2, Stack, styled, Typography, useColorScheme, useTheme } from '@mui/material'
import { Link } from 'react-router-dom'

import { bottomFooterNav } from '@/constants/nav'
import { useDeviceType } from '@/hooks/useDeviceType'

const BottomFooterBox = styled(Box)(({ theme }) => ({
  padding: '16px 150px',
  [theme.breakpoints.down('lg')]: {
    padding: '16px 20px'
  }
}))

export default function BottomFooter({ backgroundColor }: { backgroundColor?: string }) {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()
  const theme = useTheme()

  return (
    <BottomFooterBox
      bgcolor={backgroundColor ? backgroundColor : mode === 'light' ? '#FAFAFA' : theme.palette.warning.main}
    >
      <Stack justifyContent='space-between' direction={isDesktop ? 'row' : 'column'} gap={2}>
        <Typography variant='body1' color='textDisabled' textAlign={isDesktop ? 'left' : 'center'}>
          © 2024 GSA, Inc. All rights reserved
        </Typography>

        <Grid2 component='ul' spacing={2} columns={isDesktop ? 12 : 9} container justifyContent='center'>
          {bottomFooterNav.map((item, index) => (
            <Grid2
              component='li'
              key={`index-${index}`}
              size={{ lg: 'auto', xs: 3 }}
              justifyContent='center'
              display='flex'
            >
              <Typography variant='body1' component={Link} to={item.link} color='textDisabled'>
                {item.title}
              </Typography>
            </Grid2>
          ))}
        </Grid2>
      </Stack>
    </BottomFooterBox>
  )
}
