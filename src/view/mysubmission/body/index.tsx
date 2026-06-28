import { Grid2, Stack, Typography } from '@mui/material'

import BlankPaper from '@/components/paper/blankpaper'
import { useMemo } from 'react'
import { IconName } from '@/core/appicon'

export default function MySubmissionBody() {
  const recentChildren = useMemo(() => <></>, [])

  const submissionData = [
    {
      header: 'Recent',
      description: 'Submissions that you recently completed',
      blankIcon: 'blank-card',
      blankTitle: 'You have no recent submissions',
      children: recentChildren
    },
    {
      header: 'In Progress',
      description: 'Submissions that are incomplete',
      blankTitle: 'You have no in-progress submissions',
      blankIcon: 'blank-card',
      children: recentChildren
    }
  ]

  return (
    <Grid2 container spacing='50px' component='ul'>
      {submissionData.map((item, index) => (
        <Grid2 size={{ md: 6, xs: 12 }} component='li' key={`index-${index}`} gap={2}>
          <Stack gap={2}>
            <Stack gap={0.5}>
              <Typography variant='h6'>{item.header}</Typography>
              <Typography variant='body1' color='textDisabled'>
                {item.description}
              </Typography>
            </Stack>
            <BlankPaper
              blankTitle={item.blankTitle}
              blankIcon={item.blankIcon as IconName}
              dataLength={0}
              sx={{
                minHeight: '500px'
              }}
            >
              {item.children}
            </BlankPaper>
          </Stack>
        </Grid2>
      ))}
    </Grid2>
  )
}
