import { Stack, Typography } from '@mui/material'

export default function MembershipFooter() {
  return (
    <Stack gap={0.5}>
      <Typography variant='body2' color='textDisabled'>
        *Redeem points for free grading submissions or upgrades:
      </Typography>
      <Stack>
        <Typography variant='body2' color='textDisabled'>
          100 points = 1 free standard submission.
          <br />
          200 points = 1 free Express submission.
          <br />
          50 points = Upgrade from Standard to Express.
        </Typography>
      </Stack>
    </Stack>
  )
}
