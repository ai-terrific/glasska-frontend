import { AppIcon } from '@/core/appicon'
import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function MySubmissionHeader() {
  return (
    <Stack direction='row' justifyContent='space-between'>
      <Typography variant='h3' textTransform='capitalize'>
        my submission
      </Typography>
      <Link to='/createsubmission'>
        <Button color='secondary' startIcon={<AppIcon name='add' size={16} />}>
          Create New Submission
        </Button>
      </Link>
    </Stack>
  )
}
