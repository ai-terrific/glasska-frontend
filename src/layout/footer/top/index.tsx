import { Box, Stack, styled, Typography as MuiTypography, useColorScheme, type TypographyProps } from '@mui/material'
import { Link } from 'react-router-dom'
import { useTheme } from '@mui/material/styles'

import { footerNavs } from '@/constants/nav'
import { AppIcon } from '@/core/appicon'
import { useDeviceType } from '@/hooks/useDeviceType'

const TopFooterBox = styled(Box)(({ theme }) => ({
  padding: '50px 150px',
  [theme.breakpoints.down('lg')]: {
    padding: '24px 20px'
  }
}))

const Typography = styled(MuiTypography)<TypographyProps>(({ theme }) => ({
  [theme.breakpoints.down('lg')]: {
    textAlign: 'center'
  }
}))

export default function TopFooter() {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()
  const theme = useTheme()

  return (
    <TopFooterBox
      bgcolor={mode === 'light' ? '#FAFAFA' : theme.palette.warning.main}
      borderColor={theme.palette.divider}
      borderTop='1px solid'
    >
      <Stack direction={isDesktop ? 'row' : 'column'} justifyContent={isDesktop ? 'space-between' : 'center'} gap={2}>
        <Stack gap={2} alignItems={isDesktop ? 'flex-start' : 'center'}>
          <AppIcon name='logo' width={180} height={50} />
          <Typography
            color={mode === 'light' ? 'textDisabled.light' : 'textDisabled'}
            fontSize='body1'
            maxWidth='272px'
            fontWeight={400}
          >
            Grading Specialists Authority (GSA) & GSA/DNA are divisions of Collectors Holdings, Inc.
          </Typography>
        </Stack>

        {footerNavs.map((item, index) => (
          <Stack gap={isDesktop ? 3 : 2} key={`index-${index}`}>
            <Typography color='textDisabled' variant='body1' textTransform='capitalize' fontWeight={400}>
              {item.header}
            </Typography>
            <Stack component='ul' gap='12px'>
              {item.children.map((child, childId) => (
                <Stack component='li' key={`index-${childId}`}>
                  <MuiTypography
                    component={Link}
                    to={child.link}
                    variant='body1'
                    textAlign={isDesktop ? 'left' : 'center'}
                    color='primary'
                    textTransform='capitalize'
                    fontWeight={600}
                  >
                    {child.title}
                  </MuiTypography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        ))}
      </Stack>
    </TopFooterBox>
  )
}
