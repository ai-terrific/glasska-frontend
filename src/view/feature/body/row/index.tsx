import { AppIcon } from '@/core/appicon'
import { useDeviceType } from '@/hooks/useDeviceType'
import { Box, Button, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

const Paper = styled(MuiPaper)(({ theme }) => ({
  padding: '56px 63px',
  width: '300px',
  height: '360px',
  backgroundColor: '#f1f1f1',
  ...theme.applyStyles('dark', {
    backgroundColor: '#272729'
  })
}))

export default function FeatureBodyRow({
  title,
  detail,
  img,
  index
}: {
  title: string
  detail: string
  img: string
  index: number
}) {
  const { isMobile } = useDeviceType()

  return (
    <Stack
      justifyContent={!isMobile ? 'space-between' : 'center'}
      alignItems={isMobile ? 'center' : ''}
      direction={isMobile ? 'column-reverse' : index % 2 === 0 ? 'row' : 'row-reverse'}
      gap={4}
    >
      {isMobile && (
        <Stack justifyContent='flex-start' width='100%'>
          <Button color='secondary' endIcon={<AppIcon name='right' size={24} />}>
            See Detail
          </Button>
        </Stack>
      )}

      <Stack gap='12px' maxWidth='500px'>
        <Typography variant='h2' letterSpacing='-1.44px'>
          {title}
        </Typography>
        <Typography variant='h6' color='textDisabled'>
          {detail}
        </Typography>
      </Stack>

      <Paper>
        <Box
          component='img'
          src={img}
          width='100%'
          height='100%'
          borderRadius='12px'
          boxShadow={'10px 4px 32px 10px rgba(12, 12, 13, 0.06)'}
        />
      </Paper>
    </Stack>
  )
}
