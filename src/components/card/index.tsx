import { Button, Chip, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

import { AppIcon } from '@/core/appicon'

const Paper = styled(MuiPaper)(({ theme }) => ({
  padding: '32px',
  height: '100%',
  ':hover': {
    borderColor: theme.palette.secondary.main,
    cursor: 'pointer'
  },
  borderColor: theme.palette.divider,
  backgroundColor: theme.palette.warning.main
}))

export default function Paycard({
  header,
  payAmount,
  chip,
  detail,
  feature,
  buttonTitle,
  disabled = false,
  range,
  rangeLabel = true,
  onButtonClick
}: {
  header: string
  payAmount: string | number
  chip?: string
  detail: string
  buttonTitle: string
  feature: (string | React.ReactNode)[]
  disabled?: boolean
  onButtonClick?: () => void
  range?: string
  rangeLabel?: boolean
}) {
  return (
    <Paper>
      <Stack gap={4}>
        <Stack justifyContent='space-between' direction='row' alignItems='center'>
          <Stack gap={1} direction='row' justifyContent='center' alignItems='center'>
            <Typography textTransform='capitalize' variant='h5' lineHeight='32px' sx={{

            }}>
              {header}
            </Typography>
            {chip && <Chip size='medium' label={chip} color='secondary' />}
          </Stack>

          <Stack gap={1} alignItems='flex-end' direction='row'>
            <Stack direction='row' alignItems='flex-start'>
              {payAmount !== 'free' && (
                <Typography variant='subtitle1' fontWeight={600} lineHeight='24px'>
                  $
                </Typography>
              )}
              <Typography variant='h3' textTransform='capitalize' lineHeight='32px'>
                {typeof payAmount === 'string' ? payAmount : payAmount.toFixed(0)}
              </Typography>
            </Stack>
            {rangeLabel && range && (
              <Typography variant='body1' color='textDisabled'>
                / {range}
              </Typography>
            )}
          </Stack>
        </Stack>

        <Typography variant='body1' color='textDisabled' minHeight='48px' lineHeight='16px'>
          {detail}
        </Typography>

        <Button
          size='large'
          color='secondary'
          disabled={disabled}
          onClick={onButtonClick}
          sx={{
            fontSize: '14px'
          }}
        >
          {buttonTitle}
        </Button>

        <Stack component='ul' gap='12px'>
          {feature.map((item, index) => (
            <Stack component='li' key={`index-${index}`} direction='row' gap={1}>
              <AppIcon name='tick' colors='secondary.main' size={16} />
              <Typography variant='body1' color='textDisabled'>
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Paper>
  )
}
