import { Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function ServicesFooter() {
  return (
    <Stack gap={0.5}>
      <Typography variant='body2' color='textDisabled'>
        Join&nbsp;
        <Typography variant='overline' textTransform='none' color='secondary' component={Link} to='/membership'>
          membership & points program
        </Typography>
        &nbsp;for more benefits
      </Typography>
    </Stack>
  )
}
