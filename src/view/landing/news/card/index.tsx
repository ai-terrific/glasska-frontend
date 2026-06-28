import { Box, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'
import moment from 'moment'

const Paper = styled(MuiPaper)({
  padding: '16px',
  height: '100%'
})

export default function NewsCard({ img, date, header }: { img: string; date: Date; header: string }) {
  return (
    <Paper>
      <Stack gap={3}>
        <Box component='img' src={img} alt={header} width='100%' />
        <Stack gap={1}>
          <Typography
            variant='h5'
            sx={{
              WebkitLineClamp: 2,
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              alignSelf: 'stretch',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {header}
          </Typography>
          <Typography color='textDisabled'>{moment(date).format('MMM D, YYYY')}</Typography>
        </Stack>
      </Stack>
    </Paper>
  )
}
