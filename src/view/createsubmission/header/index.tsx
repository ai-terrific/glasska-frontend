import { Box, Button, Container, Stack, Step, StepButton, Stepper, Typography, useColorScheme } from '@mui/material'

import { useDeviceType } from '@/hooks/useDeviceType'
import { submissionStep } from '@/constants'
import { useSubmission } from '@/context/submission.context'

export default function Submissionheader() {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()

  const { step } = useSubmission()

  return (
    <Box
      width='100%'
      padding={!isDesktop ? '20px 20px' : '20px 200px'}
      zIndex={1000}
      sx={theme => ({
        borderBottom: '1px solid',
        borderColor: theme.palette.divider,
        backgroundColor: mode === 'dark' ? theme.palette.warning.main : '#fff'
      })}
    >
      <Container>
        <Stack justifyContent='space-between' direction='row'>
          <Stepper activeStep={step}>
            {submissionStep.map((item, index) => (
              <Step key={`index-${index}`} completed={index < step}>
                <StepButton
                  icon={
                    <Box
                      width='18px'
                      height='18px'
                      borderRadius='1000px'
                      sx={theme => ({
                        backgroundColor: index < step ? theme.palette.secondary.main : '#f1f1f1',
                        fontFamily: 'Manrope',
                        fontSize: '12px',
                        color: index < step ? 'white' : index === step ? '' : '#797979',
                        fontWeight: 700,
                        ...theme.applyStyles('dark', {
                          color: index < step ? 'white' : index === step ? '#1D1D1F !important' : '#797979',
                          backgroundColor:
                            index < step ? theme.palette.secondary.main : index === step ? '#fff' : '#1d1d1f'
                        })
                      })}
                    >
                      {index + 1}
                    </Box>
                  }
                >
                  {item.title}
                </StepButton>
              </Step>
            ))}
          </Stepper>

          {isDesktop && (
            <Stack direction='row' gap={2} alignItems='center'>
              <Typography variant='body1' color='textDisabled'>
                Auto-saved
              </Typography>
              <Button>Save & Exit</Button>
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
