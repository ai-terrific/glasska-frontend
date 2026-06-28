import {
  Box,
  Paper as MuiPaper,
  Container,
  Stack,
  styled,
  useColorScheme,
  Typography as MuiTypography,
  InputBase,
  Button
} from '@mui/material'

import { AppIcon } from '@/core/appicon'
import { useDeviceType } from '@/hooks/useDeviceType'

const Typography = styled(MuiTypography)(({ theme }) => ({
  [theme.breakpoints.down('md')]: {
    textAlign: 'center'
  }
}))

const VerificationBox = styled(Box)(({ theme }) => ({
  padding: '50px 200px',
  borderRadius: '24px',
  [theme.breakpoints.down('lg')]: {
    padding: '24px 20px'
  }
}))

const Paper = styled(MuiPaper)(({ theme }) => ({
  padding: '32px',
  backgroundColor: theme.palette.primary.main,
  ...theme.applyStyles('dark', {
    backgroundColor: theme.palette.secondary.main
  })
}))

export default function Verification() {
  const { mode } = useColorScheme()
  const { isMobile } = useDeviceType()

  return (
    <Container>
      <VerificationBox>
        <Paper>
          <Stack
            direction={isMobile ? 'column' : 'row'}
            gap={3}
            alignItems={isMobile ? 'center' : 'left'}
            justifyContent={isMobile ? 'center' : 'space-between'}
          >
            <AppIcon
              name='s-logo'
              width={52}
              height={64}
              colors={mode === 'light' ? 'secondary.main' : 'primary.main'}
            />

            <Stack gap={1}>
              <Typography variant='h3' color='white'>
                Cert Verification
              </Typography>
              <Typography variant='subtitle1' color='white' maxWidth='400px'>
                Verify the validity of PSA & PSA/DNA certification numbers.
              </Typography>
            </Stack>

            <Stack direction={isMobile ? 'column' : 'row'} gap={2} alignItems='center'>
              <InputBase
                placeholder='Enter 7 or 8 digit cert number'
                sx={{
                  width: '300px'
                }}
              />

              <Button
                color={mode === 'light' ? 'secondary' : 'warning'}
                startIcon={<AppIcon name='verified' size={20} />}
                size='large'
                sx={{
                  width: 'fit-content !important'
                }}
              >
                Verify
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </VerificationBox>
    </Container>
  )
}
