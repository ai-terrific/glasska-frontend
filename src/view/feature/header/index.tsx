import { Stack, Typography as MuiTypography, styled } from '@mui/material'

const Typography = styled(MuiTypography)({
  textAlign: 'center'
})

export default function FeatureHeader() {
  return (
    <Stack gap='12px'>
      <Typography variant='h6' color='secondary'>
        🔥 Fan favourite
      </Typography>
      <Typography variant='h1'>Why This Program Stands Out</Typography>
      <Typography variant='h6' color='textDisabled'>
        Trusted by collectors and sports fan worldwide
      </Typography>
    </Stack>
  )
}
